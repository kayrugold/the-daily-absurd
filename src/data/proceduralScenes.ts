import { ALL_ISSUES, ALL_SKETCH_SCRIPTS, ORDERED_ISSUE_IDS } from './issueRegistry';
import {
  ProceduralScene,
  buildProceduralScene,
  selectProceduralScene,
} from './proceduralArt';
import { IssueId, SketchId, SketchScript } from './sketches';

const sceneCache = new Map<SketchId, ProceduralScene>();

function issueNumber(id: IssueId): number {
  const match = id.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

function sketchesForIssue(issueId: IssueId): SketchScript[] {
  const issue = ALL_ISSUES[issueId];
  if (!issue) return [];
  const ids = new Set<SketchId>([
    issue.coverSketchId,
    ...(issue.spreadSketchId ? [issue.spreadSketchId] : []),
    ...issue.sidebarStories.map((story) => story.id),
    ...issue.livingStrips.map((strip) => strip.id),
  ]);
  return [...ids]
    .map((id) => ALL_SKETCH_SCRIPTS[id])
    .filter((script): script is SketchScript => Boolean(script));
}

function neighbouringIssueIds(issueId: IssueId): IssueId[] {
  const ordered = [...ORDERED_ISSUE_IDS].sort((a, b) => issueNumber(a) - issueNumber(b));
  const index = ordered.indexOf(issueId);
  if (index < 0) return [];
  const neighbours: IssueId[] = [];
  if (index > 0) neighbours.push(ordered[index - 1]);
  if (index + 1 < ordered.length) neighbours.push(ordered[index + 1]);
  return neighbours;
}

export function getProceduralScene(sketchId: SketchId): ProceduralScene | null {
  const cached = sceneCache.get(sketchId);
  if (cached) return cached;

  const script = ALL_SKETCH_SCRIPTS[sketchId];
  if (!script) return null;

  const siblingSketches = sketchesForIssue(script.issueId).filter(
    (sibling) => sibling.id !== sketchId,
  );
  const priorSketches = neighbouringIssueIds(script.issueId).flatMap(sketchesForIssue);
  const priorScenes = [...priorSketches, ...siblingSketches].map((prior) =>
    buildProceduralScene(prior.issueId, prior, 0),
  );

  const scene = selectProceduralScene(script.issueId, script, priorScenes);
  sceneCache.set(sketchId, scene);
  return scene;
}

export function getProceduralSceneForIssue(issueId: IssueId): ProceduralScene | null {
  const issue = ALL_ISSUES[issueId];
  if (!issue) return null;
  return getProceduralScene(issue.coverSketchId);
}

export function issueHasProceduralArtV2(issueId: IssueId): boolean {
  return (ALL_ISSUES[issueId]?.proceduralArtVersion ?? 0) >= 2;
}

export function shouldUseProceduralArt(issueId: IssueId, previewEnabled: boolean): boolean {
  return previewEnabled || issueHasProceduralArtV2(issueId) || issueNumber(issueId) >= 3;
}
