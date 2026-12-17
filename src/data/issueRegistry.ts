import type { ComicStripIssue } from '../components/SimpleComicStrip';
import { ADVICE_LETTERS, type AdviceLetter } from './adviceColumn';
import { DAILY_LAUGHTER_SCRIPTS, DailyLaughterItem } from './dailyLaughter';
import { HOROSCOPES, HoroscopeEntry } from './horoscopes';
import { ISSUES as STATIC_ISSUES, IssueConfig, IssueId, SKETCH_SCRIPTS as STATIC_SKETCHES, SketchId, SketchScript } from './sketches';

export interface DynamicIssueBundle {
  schemaVersion: 1;
  issue: IssueConfig;
  sketches: Record<SketchId, SketchScript>;
  dailyComic?: ComicStripIssue;
  adviceLetters?: AdviceLetter[];
  dailyLaughter?: DailyLaughterItem[];
  horoscopes?: HoroscopeEntry[];
}

function parseIssueNumber(id: string): number {
  const match = id.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

function isValidDynamicBundle(value: unknown): value is DynamicIssueBundle {
  if (!value || typeof value !== 'object') return false;
  const bundle = value as Partial<DynamicIssueBundle>;
  if (!bundle.issue || typeof bundle.issue !== 'object') return false;
  if (typeof bundle.issue.id !== 'string' || !bundle.issue.id.trim()) return false;
  if (typeof bundle.issue.coverSketchId !== 'string' || !bundle.issue.coverSketchId.trim()) return false;
  if (!Array.isArray(bundle.issue.sidebarStories) || bundle.issue.sidebarStories.length < 2) return false;
  if (!Array.isArray(bundle.issue.livingStrips)) return false;
  if (!bundle.sketches || typeof bundle.sketches !== 'object') return false;
  if (!(bundle.issue.coverSketchId in bundle.sketches)) return false;
  return true;
}

const rawIssueModules = import.meta.glob('./issues/*.json', { eager: true });

const dynamicIssues: Record<IssueId, IssueConfig> = {};
const dynamicSketches: Record<SketchId, SketchScript> = {};
const issueComics: Record<IssueId, ComicStripIssue> = {};
const issueAdvice: Record<IssueId, AdviceLetter[]> = {};
const issueDailyLaughter: Record<IssueId, DailyLaughterItem[]> = {};
const issueHoroscopes: Record<IssueId, HoroscopeEntry[]> = {};

for (const mod of Object.values(rawIssueModules)) {
  const candidate = (mod as { default?: unknown })?.default ?? mod;
  if (!isValidDynamicBundle(candidate)) continue;

  const { issue, sketches, dailyLaughter, horoscopes, adviceLetters, dailyComic } = candidate;
  dynamicIssues[issue.id] = issue;
  if (dailyComic?.panels?.length === 3) issueComics[issue.id] = dailyComic;
  if (Array.isArray(adviceLetters) && adviceLetters.length > 0) issueAdvice[issue.id] = adviceLetters;
  for (const [sketchId, script] of Object.entries(sketches)) {
    dynamicSketches[sketchId] = script;
  }
  if (Array.isArray(dailyLaughter) && dailyLaughter.length > 0) {
    issueDailyLaughter[issue.id] = dailyLaughter;
  }
  if (Array.isArray(horoscopes) && horoscopes.length > 0) {
    issueHoroscopes[issue.id] = horoscopes;
  }
}

const staticIssuesWithSpread: Record<IssueId, IssueConfig> = {
  ...STATIC_ISSUES,
  ...(STATIC_ISSUES['issue-002']
    ? {
        'issue-002': {
          ...STATIC_ISSUES['issue-002'],
          spreadSketchId: 'emergency-canceled',
        },
      }
    : {}),
};

export const ALL_ISSUES: Record<IssueId, IssueConfig> = {
  ...staticIssuesWithSpread,
  ...dynamicIssues,
};

export const ALL_SKETCH_SCRIPTS: Record<SketchId, SketchScript> = {
  ...STATIC_SKETCHES,
  ...dynamicSketches,
};

export const ORDERED_ISSUE_IDS: IssueId[] = Object.keys(ALL_ISSUES).sort(
  (a, b) => parseIssueNumber(b) - parseIssueNumber(a) || b.localeCompare(a),
);

export const LATEST_ISSUE_ID: IssueId = ORDERED_ISSUE_IDS[0] ?? 'issue-002';

export function getIssueDailyLaughter(issueId: IssueId): DailyLaughterItem[] {
  return issueDailyLaughter[issueId] ?? DAILY_LAUGHTER_SCRIPTS;
}

export function getIssueHoroscopes(issueId: IssueId): HoroscopeEntry[] {
  return issueHoroscopes[issueId] ?? HOROSCOPES;
}

export function getIssueAdvice(issueId: IssueId): AdviceLetter[] {
  if (issueAdvice[issueId]) return issueAdvice[issueId];
  const offset = (parseIssueNumber(issueId) - 1) % ADVICE_LETTERS.length;
  return [...ADVICE_LETTERS.slice(offset), ...ADVICE_LETTERS.slice(0, offset)];
}

export function getIssueComic(issueId: IssueId): ComicStripIssue | undefined {
  return issueComics[issueId];
}
