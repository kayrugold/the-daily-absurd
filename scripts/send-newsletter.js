import fs from 'fs';
import path from 'path';

const SITE_URL = process.env.SITE_URL || 'https://the-daily-absurd.pages.dev';
const ISSUES_DIR = path.join('src', 'data', 'issues');
const STATE_PATH =
  process.env.NEWSLETTER_STATE_PATH || path.join('src', 'data', 'newsletter-state.json');

function parseArgs(argv) {
  const args = { dryRun: false, force: false, issueId: '', file: '', help: false };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--dry-run' || token === '--preview') args.dryRun = true;
    else if (token === '--force' || token === '--resend') args.force = true;
    else if (token === '--issue' && argv[i + 1]) args.issueId = argv[++i].trim();
    else if (token === '--file' && argv[i + 1]) args.file = argv[++i].trim();
    else if (token === '--help' || token === '-h') args.help = true;
  }
  return args;
}

function flagFromEnv(name) {
  return ['1', 'true', 'yes', 'on'].includes(String(process.env[name] || '').toLowerCase());
}

function resolveIssueId(explicitId) {
  if (explicitId) return explicitId;
  if (process.env.ISSUE_ID) return process.env.ISSUE_ID.trim();

  let maxNum = 0;
  let latestId = '';
  if (fs.existsSync(ISSUES_DIR)) {
    for (const file of fs.readdirSync(ISSUES_DIR)) {
      const match = file.match(/^issue-(\d+)\.json$/);
      if (!match) continue;
      const num = parseInt(match[1], 10);
      if (num >= maxNum) {
        maxNum = num;
        latestId = `issue-${match[1]}`;
      }
    }
  }
  return latestId;
}

function readState() {
  try {
    return JSON.parse(fs.readFileSync(STATE_PATH, 'utf8')) || {};
  } catch {
    return {};
  }
}

function writeState(state) {
  fs.mkdirSync(path.dirname(STATE_PATH), { recursive: true });
  fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 2) + '\n');
}

function buildIssuePayload(bundle) {
  const { issue, sketches } = bundle;
  const cover = sketches[issue.coverSketchId];
  const issueUrl = `${SITE_URL}/?issue=${encodeURIComponent(issue.id)}`;

  const bodyLines = [
    `# ${cover?.title || issue.shortLabel}`,
    `_${issue.issueBadge}_`,
    '',
    issue.coverCaption,
    '',
    `👉 **[Read & Watch Today's Full Edition](${issueUrl})**`,
    '',
    '---',
    '',
    '### Also in Today’s Paper',
    ...(issue.spreadSketchId && sketches[issue.spreadSketchId]
      ? [
          `- **Double Spread: ${sketches[issue.spreadSketchId].title}** — ${sketches[issue.spreadSketchId].article?.deck || ''} ([Read Spread](${SITE_URL}/?sketch=${encodeURIComponent(issue.spreadSketchId)}&tab=article))`,
        ]
      : []),
    ...issue.sidebarStories.map(
      (s) => `- **${s.title}** — ${s.summary} ([Open Bit](${SITE_URL}/?sketch=${encodeURIComponent(s.id)}&tab=theater))`,
    ),
    ...issue.livingStrips.map(
      (s) => `- **${s.title}** — ${s.summary} ([Play Strip](${SITE_URL}/?sketch=${encodeURIComponent(s.id)}&tab=theater))`,
    ),
    '',
    '---',
    `Browse the full archive anytime at [The Daily Absurd](${SITE_URL}).`,
    '_Independent nonsense since tomorrow. Fictional satire only — zero real names._',
  ];

  return {
    subject: `🗞️ The Daily Absurd: ${cover?.title || issue.shortLabel}`,
    body: bodyLines.join('\n'),
    status: 'about_to_send',
  };
}

function buildIdempotencyKey(issueId, force) {
  const base = `daily-absurd-newsletter-${issueId}`;
  if (!force) return base;
  // Re-running the same CI run reuses the same key (no duplicate); a brand-new
  // manually triggered resend gets a fresh run id and therefore a fresh send.
  const runToken = process.env.GITHUB_RUN_ID || `local-${Date.now()}`;
  return `${base}-resend-${runToken}`;
}

function maskHeaders(headers) {
  const masked = { ...headers };
  if (masked.Authorization) masked.Authorization = 'Token ***MASKED***';
  return masked;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(`Usage: node scripts/send-newsletter.js [options]

Options:
  --issue <id>   Issue to send (default: ISSUE_ID env or latest issue file)
  --file <path>  Explicit issue JSON path (default: src/data/issues/<id>.json)
  --dry-run      Print the exact headers + payload without calling Buttondown
  --force        Resend even if the local state says this issue was already sent
  --resend       Alias for --force

Environment:
  BUTTONDOWN_API_KEY     Required for a live send (optional in dry-run)
  ISSUE_ID               Default issue id
  DRY_RUN=1              Same as --dry-run
  FORCE_RESEND=1         Same as --force
  NEWSLETTER_STATE_PATH  Override the local dispatch state file`);
    return;
  }

  const dryRun = args.dryRun || flagFromEnv('DRY_RUN');
  const force = args.force || flagFromEnv('FORCE_RESEND');
  const apiKey = process.env.BUTTONDOWN_API_KEY;

  const issueId = resolveIssueId(args.issueId);
  if (!issueId) {
    throw new Error(
      'No issue id available. Pass --issue, set ISSUE_ID, or add an issue JSON file.',
    );
  }

  const issuePath = args.file || path.join(ISSUES_DIR, `${issueId}.json`);
  if (!fs.existsSync(issuePath)) {
    throw new Error(`Issue file not found: ${issuePath}`);
  }

  const bundle = JSON.parse(fs.readFileSync(issuePath, 'utf8'));
  const payload = buildIssuePayload(bundle);
  const idempotencyKey = buildIdempotencyKey(issueId, force);
  const headers = {
    Authorization: `Token ${apiKey || '***UNSET***'}`,
    'Content-Type': 'application/json',
    'X-Buttondown-Live-Dangerously': 'true',
    'X-Idempotency-Key': idempotencyKey,
  };

  const state = readState();
  const alreadySent = state[issueId]?.status === 'sent';

  if (dryRun) {
    console.log('🧪 DRY RUN — no email will be sent and no state will be written.');
    console.log(`Issue: ${issueId} (${issuePath})`);
    console.log(`Already marked sent locally: ${alreadySent ? 'yes' : 'no'}`);
    if (alreadySent && !force) {
      console.log('ℹ️  A live run would SKIP this issue (use --force/--resend to override).');
    }
    console.log(`\nPOST https://api.buttondown.com/v1/emails`);
    console.log('Headers:');
    console.log(JSON.stringify(maskHeaders(headers), null, 2));
    console.log('Payload:');
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  if (!apiKey) {
    console.log('ℹ️  BUTTONDOWN_API_KEY not set — skipping morning email blast.');
    return;
  }

  if (alreadySent && !force) {
    console.log(
      `ℹ️  ${issueId} already dispatched locally (${state[issueId].sentAt}). Skipping to avoid a duplicate blast. Use --force/--resend to override.`,
    );
    return;
  }

  let res;
  for (let attempt = 1; attempt <= 3; attempt++) {
    res = await fetch('https://api.buttondown.com/v1/emails', {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });
    if (res.status !== 409) break;
    console.warn(`↻ Buttondown reports the idempotency key is still in progress (409); retry ${attempt}/3...`);
    await new Promise((resolve) => setTimeout(resolve, 5000 * attempt));
  }

  if (!res.ok) {
    const errText = await res.text();
    const hint =
      res.status === 400 && errText.includes('sending_requires_confirmation')
        ? ' (the X-Buttondown-Live-Dangerously header is missing or was rejected)'
        : '';
    throw new Error(`Buttondown API HTTP ${res.status}${hint}: ${errText}`);
  }

  const data = await res.json();
  state[issueId] = {
    status: 'sent',
    sentAt: new Date().toISOString(),
    emailId: data.id || null,
    subject: payload.subject,
    idempotencyKey,
  };
  writeState(state);

  console.log(`✅ Queued morning newsletter email via Buttondown (id: ${data.id || 'ok'})`);
  console.log(`🧾 Recorded dispatch state for ${issueId} at ${STATE_PATH}`);
}

main().catch((err) => {
  console.error('❌ Newsletter send failed:', err);
  process.exit(1);
});
