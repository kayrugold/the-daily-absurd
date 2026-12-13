import { ALL_SKETCH_SCRIPTS } from '../data/issueRegistry';
import { IssueConfig, IssueId, SketchId } from '../data/sketches';
import { ButtonCrisisArtwork, DispatchCard } from './ButtonCrisisArtwork';
import { LivingEditorialCartoon } from './LivingEditorialCartoon';

interface CoverFeatureProps {
  issue: IssueConfig;
  activeIssueId?: IssueId;
  isModalOpen: boolean;
  proceduralPreview?: boolean;
  onSelectIssue?: (id: IssueId) => void;
  onOpenSketch: (id: SketchId, tab?: 'theater' | 'article') => void;
  showEyebrow?: boolean;
}

function ClassicIssueCover({
  issue,
  onOpenSketch,
}: {
  issue: IssueConfig;
  onOpenSketch: (id: SketchId, tab?: 'theater' | 'article') => void;
}) {
  return (
    <div id="cover" className="grid grid-cols-1 md:grid-cols-[minmax(0,1.75fr)_minmax(240px,0.75fr)] gap-[17px]">
      <ButtonCrisisArtwork
        tag={issue.coverTag}
        caption={issue.coverCaption}
        onOpenSketch={onOpenSketch}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 md:grid-rows-2 gap-[17px]">
        {issue.sidebarStories.map((card) => (
          <DispatchCard
            key={card.id}
            card={card}
            className="min-h-[220px] md:min-h-[292px]"
            onOpenSketch={onOpenSketch}
          />
        ))}
      </div>
    </div>
  );
}

export function CoverFeature({
  issue,
  isModalOpen,
  proceduralPreview = false,
  onOpenSketch,
  showEyebrow = true,
}: CoverFeatureProps) {
  const coverScript = ALL_SKETCH_SCRIPTS[issue.coverSketchId];

  return (
    <section aria-labelledby={`cover-eyebrow-${issue.id}`}>
      {showEyebrow && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2 mb-3">
          <div>
            <div
              id={`cover-eyebrow-${issue.id}`}
              className="font-sans text-xs font-black tracking-[0.15em] uppercase text-[#bf302e]"
            >
              {issue.coverEyebrow}
            </div>
            <p className="hidden sm:block font-sans text-xs mt-0.5 mb-0 text-[#5c4a40]">
              {issue.issueBadge} · Watch closely. The illustrations have opinions.
            </p>
          </div>
        </div>
      )}

      {issue.id === 'issue-001' ? (
        <ClassicIssueCover issue={issue} onOpenSketch={onOpenSketch} />
      ) : coverScript ? (
        <div>
          <LivingEditorialCartoon
            issue={issue}
            script={coverScript}
            isModalOpen={isModalOpen}
            proceduralPreview={proceduralPreview}
            onOpenTheater={() => onOpenSketch(issue.coverSketchId, 'theater')}
          />

          {/* Balanced 2-column dispatch row underneath the widescreen cartoon */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[17px] mt-[17px]">
            {issue.sidebarStories.map((card) => (
              <DispatchCard
                key={card.id}
                card={card}
                className="min-h-[225px]"
                onOpenSketch={onOpenSketch}
              />
            ))}
          </div>
        </div>
      ) : (
        <ClassicIssueCover issue={issue} onOpenSketch={onOpenSketch} />
      )}
    </section>
  );
}
