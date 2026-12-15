import { BookMarked, Filter, Layers, Search, X } from 'lucide-react';
import { useMemo } from 'react';
import { ALL_ISSUES, ORDERED_ISSUE_IDS } from '../data/issueRegistry';
import { IssueId } from '../data/sketches';

export interface IssueFilterState {
  searchQuery: string;
  category: string;
}

interface IssueSearchFilterProps {
  filter: IssueFilterState;
  onChangeFilter: (next: IssueFilterState) => void;
  onJumpToIssue: (id: IssueId) => void;
  activeIssueId?: IssueId;
}

export const CATEGORY_TAGS = [
  'All Editions',
  'Aviation & Airspace',
  'Bureaucracy & Committees',
  'Civic Life & Voting',
  'Economics & Markets',
  'Climatic Allegories',
] as const;

export function IssueSearchFilter({
  filter,
  onChangeFilter,
  onJumpToIssue,
  activeIssueId,
}: IssueSearchFilterProps) {
  const categories = CATEGORY_TAGS;

  const totalIssuesCount = ORDERED_ISSUE_IDS.length;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChangeFilter({ ...filter, searchQuery: e.target.value });
  };

  const handleCategoryClick = (cat: string) => {
    onChangeFilter({
      ...filter,
      category: filter.category === cat || cat === 'All Editions' ? '' : cat,
    });
  };

  const handleClear = () => {
    onChangeFilter({ searchQuery: '', category: '' });
  };

  const hasActiveFilter = Boolean(filter.searchQuery.trim() || filter.category);

  return (
    <div className="mb-6 bg-[#fff1d6] border-3 border-[#251a20] shadow-[4px_4px_0_#24131c] p-3 sm:p-4">
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3">
        {/* Left: Quick search input */}
        <div className="relative flex-1 min-w-0 w-full max-w-md">
          <Search className="w-4 h-4 text-[#705c50] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={filter.searchQuery}
            onChange={handleSearchChange}
            placeholder="Search editions..." aria-label="Search editions by headline, topic, or minister"
            className="w-full bg-[#faf4e6] border-2 border-[#251a20] pl-9 pr-8 py-1.5 font-sans text-xs sm:text-sm text-[#251a20] placeholder-[#8a7567] focus:outline-none focus:ring-2 focus:ring-[#bf302e]"
          />
          {filter.searchQuery && (
            <button
              type="button"
              onClick={() => onChangeFilter({ ...filter, searchQuery: '' })}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#705c50] hover:text-[#bf302e] p-0.5"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Right: Edition Jumper Dropdown + Continuous Feed Indicator */}
        <div className="flex items-center gap-2 flex-wrap justify-between md:justify-end shrink-0 max-w-full">
          <label className="inline-flex items-center gap-1.5 font-sans text-[11px] font-black uppercase tracking-wider text-[#251a20] max-w-full min-w-0">
            <BookMarked className="w-3.5 h-3.5 text-[#bf302e] shrink-0" aria-hidden="true" />
            <span className="sr-only">Jump to Edition</span>
            <select
              value={activeIssueId || ''}
              onChange={(e) => {
                if (e.target.value) onJumpToIssue(e.target.value as IssueId);
              }}
              aria-label="Jump directly to an issue"
              className="bg-[#faf4e6] border-2 border-[#251a20] px-2 py-1 font-sans text-[11px] font-black uppercase tracking-wider text-[#251a20] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#bf302e] max-w-[190px] sm:max-w-[240px] md:max-w-[280px] truncate"
            >
              <option value="">Jump to Edition...</option>
              {ORDERED_ISSUE_IDS.map((id) => {
                const is = ALL_ISSUES[id];
                return (
                  <option key={id} value={id}>
                    {is.shortLabel}
                  </option>
                );
              })}
            </select>
          </label>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 font-sans text-[11px] font-bold text-[#bf302e] hover:text-[#251a20] underline transition-colors px-1"
            >
              Clear Filter
            </button>
          )}

          <div className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#251a20] text-[#fff8e6] text-[10px] font-black uppercase tracking-widest">
            <Layers className="w-3 h-3 text-[#f6ba36]" />
            Continuous Archive ({totalIssuesCount} Editions)
          </div>
        </div>
      </div>

      {/* Category Pills Row */}
      <div className="flex flex-wrap items-center gap-1.5 pb-1 mt-3 pt-2 border-t-2 border-[#251a20]/15 scrollbar-thin">
        <span className="font-sans text-[10px] font-black uppercase tracking-wider text-[#705c50] shrink-0 pr-1 flex items-center gap-1">
          <Filter className="w-3 h-3 text-[#bf302e]" />
          Topics:
        </span>
        {categories.map((cat) => {
          const isActive =
            (cat === 'All Editions' && !filter.category) || filter.category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryClick(cat)}
              className={`px-2.5 py-1 font-sans text-[10px] font-black uppercase tracking-wider transition-colors whitespace-normal break-words max-w-full border border-[#251a20] ${
                isActive
                  ? 'bg-[#251a20] text-[#ffe15f] shadow-[1px_1px_0_#24131c]'
                  : 'bg-[#faf4e6] text-[#251a20] hover:bg-[#f6ba36]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
