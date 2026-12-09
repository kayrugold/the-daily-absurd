import fs from 'fs';
import path from 'path';

const API_KEY = process.env.BUTTONDOWN_API_KEY;
const ISSUE_ID = process.env.ISSUE_ID;
const SITE_URL = 'https://the-daily-absurd.pages.dev';

async function main() {
  if (!API_KEY) {
    console.log('ℹ️  BUTTONDOWN_API_KEY not set — skipping morning email blast.');
    return;
  }
  if (!ISSUE_ID) {
    console.log('ℹ️  No ISSUE_ID provided — skipping morning email blast.');
    return;
  }

  const issuePath = path.join('src', 'data', 'issues', `${ISSUE_ID}.json`);
  if (!fs.existsSync(issuePath)) {
    throw new Error(`Issue file not found: ${issuePath}`);
  }

  const bundle = JSON.parse(fs.readFileSync(issuePath, 'utf8'));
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

  const res = await fetch('https://api.buttondown.com/v1/emails', {
    method: 'POST',
    headers: {
      Authorization: `Token ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      subject: `🗞️ The Daily Absurd: ${cover?.title || issue.shortLabel}`,
      body: bodyLines.join('\n'),
      status: 'about_to_send',
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Buttondown API HTTP ${res.status}: ${errText}`);
  }

  const data = await res.json();
  console.log(`✅ Queued morning newsletter email via Buttondown (id: ${data.id || 'ok'})`);
}

main().catch((err) => {
  console.error('❌ Newsletter send failed:', err);
  process.exit(1);
});
