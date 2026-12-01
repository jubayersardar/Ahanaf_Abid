import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  UI_COPY,
  type Language,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolio';
import {
  filterProjects,
  getProjectCountByCategory,
} from '../utils/portfolioLogic';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  lang: Language;
  onSelectProject: (project: PortfolioProject) => void;
}

const CATEGORY_ORDER: ProjectCategory[] = [
  'all',
  'web',
  'capcut',
  'ai-video',
];

export function ProjectsSection({
  lang,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(
    () => getProjectCountByCategory(PORTFOLIO_PROJECTS),
    []
  );

  const visibleProjects = useMemo(
    () => filterProjects(PORTFOLIO_PROJECTS, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  const handleReset = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  const isFullBentoView =
    activeCategory === 'all' &&
    !searchQuery.trim() &&
    visibleProjects.length === 4;

  return (
    <section id="projects" className="scroll-mt-20 py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              {UI_COPY.projects.kicker[lang]}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-4xl [text-wrap:balance]">
              {UI_COPY.projects.heading[lang]}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-zinc-400">
              {UI_COPY.projects.lead[lang]}
            </p>
          </div>

          {/* Search filter input */}
          <div className="w-full lg:w-80">
            <label htmlFor="project-search" className="sr-only">
              {UI_COPY.projects.searchLabel[lang]}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-500"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={UI_COPY.projects.searchPlaceholder[lang]}
                className="min-h-[44px] w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#141418] py-2.5 pr-10 pl-10 text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 transition-colors focus:border-blue-600 dark:focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600/15 dark:focus:ring-blue-500/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={lang === 'bn' ? 'সার্চ মুছুন' : 'Clear search'}
                  className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 dark:text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-slate-700 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive segmented category filter bar */}
        <div
          role="tablist"
          aria-label={lang === 'bn' ? 'প্রজেক্ট ক্যাটাগরি' : 'Project categories'}
          className="mt-8 flex flex-wrap items-center gap-1.5 border-b border-zinc-200 dark:border-zinc-800 pb-4"
        >
          {CATEGORY_ORDER.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isSelected
                    ? 'bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'bg-transparent text-slate-600 dark:text-zinc-400 hover:bg-zinc-200/70 dark:hover:bg-zinc-800/80 hover:text-slate-950 dark:hover:text-zinc-100'
                }`}
              >
                <span>{UI_COPY.projects.categories[category][lang]}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isSelected
                      ? 'text-slate-300 dark:text-zinc-600'
                      : 'text-slate-400 dark:text-zinc-500'
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Bento Showcase Grid */}
        {visibleProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] px-6 py-16 text-center">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-zinc-100">
              {UI_COPY.projects.emptyTitle[lang]}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-zinc-400">
              {UI_COPY.projects.emptyDescription[lang]}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-slate-900 dark:bg-zinc-100 px-5 py-2.5 text-sm font-medium text-white dark:text-zinc-950 transition-colors hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white cursor-pointer"
            >
              {UI_COPY.projects.resetFilters[lang]}
            </button>
          </div>
        ) : (
          <div
            data-testid="projects-grid"
            className={`mt-8 grid grid-cols-1 gap-6 ${
              isFullBentoView ? 'lg:grid-cols-12' : 'md:grid-cols-2'
            }`}
          >
            {visibleProjects.map((project, index) => {
              const isWideBento =
                isFullBentoView && (index === 0 || index === 3);
              const bentoSpanClass = isFullBentoView
                ? isWideBento
                  ? 'lg:col-span-7'
                  : 'lg:col-span-5'
                : '';

              return (
                <article
                  key={project.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] transition-colors duration-150 hover:border-zinc-300 dark:hover:border-zinc-700 ${bentoSpanClass}`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`${project.title[lang]} — ${UI_COPY.projects.viewDetails[lang]}`}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600 cursor-pointer"
                  >
                    {/* Media frame */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 lg:h-[290px] lg:aspect-auto">
                      <ResilientImage
                        src={project.image}
                        alt={project.imageAlt[lang]}
                        fallbackTitle={project.title[lang]}
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </div>

                    {/* Clean card body: zero pill badges, quiet inline metadata */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-zinc-400">
                          <span className="font-medium text-blue-600 dark:text-blue-400">
                            {project.categoryLabel[lang]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {project.year}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.stack.slice(0, 3).join(' / ')}</span>
                        </div>

                        <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-950 dark:text-zinc-50 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          {project.title[lang]}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                          {project.summary[lang]}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/80 pt-4 text-sm font-medium text-slate-900 dark:text-zinc-100">
                        <span className="font-mono text-xs text-slate-500 dark:text-zinc-400 tabular-nums">
                          {project.metrics[0]?.value}{' '}
                          <span className="font-sans">
                            {project.metrics[0]?.label[lang]}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 whitespace-nowrap shrink-0">
                          <span>{UI_COPY.projects.viewDetails[lang]}</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
