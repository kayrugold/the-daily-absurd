/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowDown, Layers, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AdviceColumn } from './components/AdviceColumn';
import { CoverFeature } from './components/CoverFeature';
import { DailyLaughter } from './components/DailyLaughter';
import { EmergencyCanceledSpread } from './components/EmergencyCanceledSpread';
import { GitHubVaultSection } from './components/GitHubVaultSection';
import { HoroscopeSection } from './components/HoroscopeSection';
import { IssueFilterState, IssueSearchFilter } from './components/IssueSearchFilter';
import { LivingStrips } from './components/LivingStrips';
import { Manifesto } from './components/Manifesto';
import { Masthead } from './components/Masthead';
import { NewsletterSubscribe } from './components/NewsletterSubscribe';
import { SimpleComicStrip } from './components/SimpleComicStrip';
import { SketchTheater } from './components/SketchTheater';
import { Ticker } from './components/Ticker';
import {
  ALL_ISSUES,
  ALL_SKETCH_SCRIPTS,
  LATEST_ISSUE_ID,
  ORDERED_ISSUE_IDS,
  getIssueAdvice,
  getIssueComic,
  getIssueDailyLaughter,
  getIssueHoroscopes,
} from './data/issueRegistry';
import { IssueId, SketchId } from './data/sketches';

function getInitialRouteState(): {
  issueId: IssueId;
  sketchId: SketchId | null;
  tab: 'theater' | 'article';
  proceduralPreview: boolean;
} {
  if (typeof window === 'undefined') {
    return { issueId: LATEST_ISSUE_ID, sketchId: null, tab: 'theater', proceduralPreview: false };
  }
  const params = new URLSearchParams(window.location.search);
  const sketchParam = params.get('sketch') as SketchId | null;
  const issueParam = params.get('issue') as IssueId | null;
  const tabParam = params.get('tab');
  const proceduralPreview = params.get('procedural-preview') === '1';

  if (sketchParam && sketchParam in ALL_SKETCH_SCRIPTS) {
    return {
      issueId: ALL_SKETCH_SCRIPTS[sketchParam].issueId,
      sketchId: sketchParam,
      tab: tabParam === 'article' ? 'article' : 'theater',
      proceduralPreview,
    };
  }

  if (issueParam && issueParam in ALL_ISSUES) {
    return { issueId: issueParam, sketchId: null, tab: 'theater', proceduralPreview };
  }

  return { issueId: LATEST_ISSUE_ID, sketchId: null, tab: 'theater', proceduralPreview: false };
}

export default function App() {
  const [initial] = useState(getInitialRouteState);
  const [activeIssueId, setActiveIssueId] = useState<IssueId>(initial.issueId);
  const [activeSketchId, setActiveSketchId] = useState<SketchId | null>(initial.sketchId);
  const [modalInitialTab, setModalInitialTab] = useState<'theater' | 'article'>(initial.tab);
  const [proceduralPreview, setProceduralPreview] = useState<boolean>(initial.proceduralPreview);

  // Search & Filter State
  const [filter, setFilter] = useState<IssueFilterState>({
    searchQuery: '',
    category: '',
  });

  // Number of issues loaded in the continuous scroll feed
  const [visibleIssuesCount, setVisibleIssuesCount] = useState<number>(1);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Filtered & Ordered List of Issue IDs
  const matchingIssueIds = useMemo(() => {
    let ids = [...ORDERED_ISSUE_IDS];

    // If an initial issue was explicitly linked (e.g. ?issue=issue-002), prioritize it at top
    if (activeIssueId && ids.includes(activeIssueId) && ids[0] !== activeIssueId) {
      ids = [activeIssueId, ...ids.filter((id) => id !== activeIssueId)];
    }

    if (!filter.searchQuery.trim() && !filter.category) {
      return ids;
    }

    const query = filter.searchQuery.toLowerCase().trim();
    const cat = filter.category.toLowerCase().trim();

    return ids.filter((id) => {
      const issue = ALL_ISSUES[id];
      if (!issue) return false;

      // Category matching
      if (cat && cat !== 'all editions') {
        const matchesCategory =
          issue.coverEyebrow.toLowerCase().includes(cat) ||
          issue.coverTag.toLowerCase().includes(cat) ||
          issue.sidebarStories.some((s) => s.eyebrow.toLowerCase().includes(cat)) ||
          issue.livingStrips.some((s) => s.category.toLowerCase().includes(cat));
        if (!matchesCategory) return false;
      }

      // Query matching across headlines, decks, and titles
      if (query) {
        const inIssueText =
          issue.shortLabel.toLowerCase().includes(query) ||
          issue.issueBadge.toLowerCase().includes(query) ||
          issue.coverCaption.toLowerCase().includes(query) ||
          issue.tickerHeadlines.some((h) => h.toLowerCase().includes(query)) ||
          issue.sidebarStories.some(
            (s) => s.title.toLowerCase().includes(query) || s.summary.toLowerCase().includes(query),
          ) ||
          issue.livingStrips.some(
            (s) => s.title.toLowerCase().includes(query) || s.summary.toLowerCase().includes(query),
          );

        const coverScript = ALL_SKETCH_SCRIPTS[issue.coverSketchId];
        const inCoverText =
          coverScript &&
          (coverScript.title.toLowerCase().includes(query) ||
            coverScript.article.deck.toLowerCase().includes(query) ||
            coverScript.lines.some((l) => l.text.toLowerCase().includes(query)));

        return Boolean(inIssueText || inCoverText);
      }

      return true;
    });
  }, [filter, activeIssueId]);

  // Sliced issues to render in the infinite scroll stream
  const displayedIssueIds = useMemo(() => {
    return matchingIssueIds.slice(0, visibleIssuesCount);
  }, [matchingIssueIds, visibleIssuesCount]);

  const hasMoreIssues = visibleIssuesCount < matchingIssueIds.length;

  // Intersection Observer for continuous lazy-loading as user scrolls
  useEffect(() => {
    if (!sentinelRef.current || !hasMoreIssues) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleIssuesCount((prev) => Math.min(prev + 1, matchingIssueIds.length));
        }
      },
      { rootMargin: '400px' },
    );

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMoreIssues, matchingIssueIds.length]);

  const handleJumpToIssue = (id: IssueId) => {
    setActiveIssueId(id);
    setVisibleIssuesCount(1);
    setFilter({ searchQuery: '', category: '' });

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (id === LATEST_ISSUE_ID) {
        url.searchParams.delete('issue');
      } else {
        url.searchParams.set('issue', id);
      }
      window.history.replaceState({}, '', url.toString());

      // Smooth scroll to top of edition
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handleOpenSketch = (id: SketchId, tab: 'theater' | 'article' = 'theater') => {
    setModalInitialTab(tab);
    setActiveSketchId(id);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('sketch', id);
      url.searchParams.set('tab', tab);
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleCloseSketch = () => {
    setActiveSketchId(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('sketch');
      url.searchParams.delete('tab');
      window.history.replaceState({}, '', url.toString());
    }
  };

  const primaryIssue = ALL_ISSUES[displayedIssueIds[0]] ?? ALL_ISSUES[LATEST_ISSUE_ID];

  return (
    <div className="min-h-screen flex flex-col bg-[#e6cda5] text-[#251a20]">
      <Masthead issue={primaryIssue} onOpenSketch={handleOpenSketch} />
      <Ticker headlines={primaryIssue.tickerHeadlines} />

      <main className="flex-1 w-full max-w-[1260px] mx-auto px-3 sm:px-5 pt-5 pb-16">
        {/* Search, Category Filter, and Edition Jumper */}
        <IssueSearchFilter
          filter={filter}
          onChangeFilter={setFilter}
          onJumpToIssue={handleJumpToIssue}
          activeIssueId={displayedIssueIds[0]}
        />

        {matchingIssueIds.length === 0 ? (
          <div className="bg-[#fff1d6] border-[5px] border-[#251a20] p-8 text-center my-8 shadow-[6px_6px_0_#24131c]">
            <div className="font-sans text-xs font-black uppercase tracking-widest text-[#bf302e] mb-1">
              ARCHIVE DISPATCH NOTICE
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-black text-[#251a20] mb-2">
              No Official Decrees Match Your Inquiry
            </h3>
            <p className="font-sans text-sm text-[#5c4a40] max-w-md mx-auto mb-4">
              Under Ministerial Statute 12-J, matters not currently found on the rolls are classified as non-urgent decorative silence.
            </p>
            <button
              type="button"
              onClick={() => setFilter({ searchQuery: '', category: '' })}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#251a20] text-[#fff8e6] hover:bg-[#bf302e] font-sans text-xs font-black uppercase tracking-wider transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset All Filters
            </button>
          </div>
        ) : (
          /* Continuous Scroll Feed of Editions */
          <div className="space-y-16">
            {displayedIssueIds.map((issueId, idx) => {
              const currentIssue = ALL_ISSUES[issueId];
              if (!currentIssue) return null;

              const isFirst = idx === 0;

              return (
                <article key={issueId} className="relative">
                  {/* Previous Edition Dateline Divider between issues */}
                  {!isFirst && (
                    <div className="my-12 py-3 border-y-4 border-[#251a20] bg-[#fff1d6] text-center shadow-[4px_4px_0_#24131c]">
                      <div className="font-sans text-[10px] font-black uppercase tracking-[0.25em] text-[#bf302e]">
                        ★ THE DAILY ABSURD · PREVIOUS EDITION ★
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl font-black text-[#251a20] tracking-tight mt-0.5">
                        {currentIssue.issueBadge} — {currentIssue.shortLabel}
                      </h3>
                    </div>
                  )}

                  {/* Featured Animated Cartoon Cover */}
                  <CoverFeature
                    issue={currentIssue}
                    activeIssueId={currentIssue.id}
                    isModalOpen={activeSketchId !== null}
                    proceduralPreview={proceduralPreview}
                    onOpenSketch={handleOpenSketch}
                    showEyebrow={true}
                  />

                  {/* Full-Page Double Spread (if present) */}
                  {currentIssue.spreadSketchId && ALL_SKETCH_SCRIPTS[currentIssue.spreadSketchId] && (
                    <EmergencyCanceledSpread
                      sketchId={currentIssue.spreadSketchId}
                      isModalOpen={activeSketchId !== null}
                      onOpenSketch={handleOpenSketch}
                    />
                  )}

                  {/* Living Strips Showcase */}
                  <LivingStrips
                    activeIssueId={currentIssue.id}
                    proceduralPreview={proceduralPreview}
                    onOpenSketch={handleOpenSketch}
                  />

                  {/* Shared Editorial Feasts (Rendered after primary issue) */}
                  {isFirst && (
                    <>
                      {/* Satirical Advice Column: Letters to the Ministry */}
                      <AdviceColumn key={currentIssue.id} letters={getIssueAdvice(currentIssue.id)} />

                      {/* 3-Panel Comic Strip */}
                      <SimpleComicStrip key={currentIssue.id} issueNumber={Number(currentIssue.id.replace('issue-', ''))} dailyComic={getIssueComic(currentIssue.id)} />

                      {/* Readers Digest Dialogue Laughter */}
                      <DailyLaughter items={getIssueDailyLaughter(currentIssue.id)} />

                      {/* Absurd Horoscopes */}
                      <HoroscopeSection entries={getIssueHoroscopes(currentIssue.id)} />
                    </>
                  )}
                </article>
              );
            })}

            {/* Continuous Stream Sentinel / Load More Button */}
            <div ref={sentinelRef} className="pt-6 pb-2 text-center">
              {hasMoreIssues ? (
                <div className="inline-flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setVisibleIssuesCount((prev) => prev + 1)}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#251a20] text-[#fff8e6] hover:bg-[#bf302e] border-3 border-[#251a20] font-sans text-xs sm:text-sm font-black uppercase tracking-wider shadow-[4px_4px_0_#0f0a0c] transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    <ArrowDown className="w-4 h-4 text-[#ffe15f]" />
                    Roll In Previous Edition: {ALL_ISSUES[matchingIssueIds[visibleIssuesCount]]?.shortLabel || 'Next Archive'}
                  </button>
                  <span className="font-sans text-[11px] font-bold text-[#5c4a40] tracking-wide">
                    Or simply scroll down — the broadsheet continues backward in time.
                  </span>
                </div>
              ) : (
                <div className="py-4 border-t-2 border-[#251a20]/25 font-sans text-[11px] font-bold uppercase tracking-widest text-[#5c4a40] flex items-center justify-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#bf302e]" />
                  End of Current Rolls ({matchingIssueIds.length} of {matchingIssueIds.length} Editions Loaded)
                </div>
              )}
            </div>
          </div>
        )}

        {/* Morning Delivery Newsletter Subscription */}
        <NewsletterSubscribe issue={primaryIssue} />

        {/* GitHub Media Vault Archive */}
        <GitHubVaultSection />

        {/* Satirical Broadsheet Manifesto */}
        <Manifesto
          coverSketchId={primaryIssue.coverSketchId}
          onOpenSketch={(id) => handleOpenSketch(id, 'theater')}
        />
      </main>

      {/* Footer with RSS and Studio Links */}
      <footer className="py-6 px-4 text-center font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[#493d37] border-t-2 border-[#251a20]/20 bg-[#ebd5b3]">
        <div className="flex flex-wrap items-center justify-center gap-4 mb-2">
          <span>© 2026 The Daily Absurd · Living Satire Edition</span>
          <span>·</span>
          <a
            href="/feed.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#bf302e] hover:underline"
          >
            RSS Feed
          </a>
          <span>·</span>
          <a
            href="https://andysdevstudio.pages.dev/"
            className="text-[#253c5b] underline decoration-2 underline-offset-2 hover:text-[#bf302e] transition-colors"
          >
            Back to Andy&apos;s Dev Studio
          </a>
        </div>
        <p className="text-[10px] text-[#705c50] normal-case">
          Fictional political satire and absurd bureaucratic commentary. All ministries, buttons, and decrees are entirely fictional.
        </p>
      </footer>

      {/* Full-Screen Sketch Theater & Article Reading Modal */}
      <SketchTheater
        activeSketchId={activeSketchId}
        initialTab={modalInitialTab}
        activeIssueId={primaryIssue.id}
        proceduralPreview={proceduralPreview}
        onClose={handleCloseSketch}
        onSelectSketch={(id) => handleOpenSketch(id, modalInitialTab)}
      />
    </div>
  );
}
