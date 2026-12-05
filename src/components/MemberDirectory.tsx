import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  LocalizedContent,
  MemberCompany,
  SectorId,
} from '../data/associationData';

interface MemberDirectoryProps {
  content: LocalizedContent;
  onSelectMember: (member: MemberCompany) => void;
}

const SECTOR_IDS: SectorId[] = ['all', 'agro', 'tourism', 'craft', 'services'];

export function MemberDirectory({
  content,
  onSelectMember,
}: MemberDirectoryProps) {
  const [selectedSector, setSelectedSector] = useState<SectorId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMembers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return content.members.filter((company) => {
      const matchesSector =
        selectedSector === 'all' || company.sectorId === selectedSector;
      if (!matchesSector) return false;
      if (!query) return true;
      return (
        company.name.toLowerCase().includes(query) ||
        company.products.toLowerCase().includes(query) ||
        company.location.toLowerCase().includes(query) ||
        company.director.toLowerCase().includes(query)
      );
    });
  }, [content.members, selectedSector, searchQuery]);

  const resetFilters = () => {
    setSelectedSector('all');
    setSearchQuery('');
  };

  return (
    <section
      id="directory"
      className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-800 mb-2">
              {content.directorySection.kicker}
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              {content.directorySection.heading}
            </h2>
          </div>

          <p className="font-mono text-xs text-slate-500 tabular-nums">
            {content.directorySection.countLabel(
              filteredMembers.length,
              content.members.length
            )}
          </p>
        </div>

        {/* Interactive Filter Bar & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div
            role="group"
            aria-label={content.directorySection.filterAriaLabel}
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start"
          >
            {SECTOR_IDS.map((sectorId) => {
              const active = selectedSector === sectorId;
              return (
                <button
                  key={sectorId}
                  type="button"
                  onClick={() => setSelectedSector(sectorId)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {content.directorySection.sectorLabels[sectorId]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={content.directorySection.searchPlaceholder}
              aria-label={content.directorySection.searchAriaLabel}
              className="w-full h-11 pl-10 pr-9 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-800 focus:ring-1 focus:ring-blue-800"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={content.directorySection.clearSearchLabel}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Directory Grid or Empty State */}
        {filteredMembers.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <p className="text-base font-semibold text-slate-900 mb-2">
              {content.directorySection.emptyTitle}
            </p>
            <p className="text-sm text-slate-500 mb-5">
              {content.directorySection.emptyDesc}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2.5 min-h-[40px] text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 transition-colors cursor-pointer"
            >
              {content.directorySection.resetBtn}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredMembers.map((company) => (
              <button
                key={company.id}
                type="button"
                onClick={() => onSelectMember(company)}
                className="group text-left bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between transition-colors hover:border-blue-800/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-xs font-medium text-slate-500">
                      {company.sectorLabel} · {company.foundedYear}
                      {content.directorySection.yearSuffix}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-slate-400 group-hover:text-blue-800 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5 leading-snug">
                    {company.name}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3">
                    {company.location}
                  </p>
                  <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {company.products}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-medium text-slate-700 tabular-nums truncate">
                    {company.capacity}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Attributable Testimonial adjacent to directory */}
        <div className="mt-12 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <blockquote className="font-serif text-lg sm:text-xl text-slate-800 leading-relaxed">
              «{content.testimonial.quote}»
            </blockquote>
          </div>
          <div className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-8 space-y-2">
            <div className="text-base font-bold text-slate-900">
              {content.testimonial.author}
            </div>
            <div className="text-sm text-slate-600">
              {content.testimonial.role} · {content.testimonial.organization}
            </div>
            <div className="pt-2 font-mono text-xs font-medium text-blue-800 tabular-nums">
              {content.testimonial.outcome}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
