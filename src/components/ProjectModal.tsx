import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  UI_COPY,
  type Language,
  type PortfolioProject,
} from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: PortfolioProject | null;
  lang: Language;
  onClose: () => void;
  onDiscussProject: (project: PortfolioProject) => void;
}

export function ProjectModal({
  project,
  lang,
  onClose,
  onDiscussProject,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 dark:bg-black/80 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal sticky header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 px-6 py-5 sm:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-zinc-400">
              <span className="font-medium text-blue-600 dark:text-blue-400">
                {project.categoryLabel[lang]}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.client[lang]}</span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-1.5 text-xl font-bold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-2xl"
            >
              {project.title[lang]}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.projects.modal.close[lang]}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#141418] text-slate-700 dark:text-zinc-300 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-slate-950 dark:hover:text-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable case study content */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          {/* High-res preview image */}
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt[lang]}
              fallbackTitle={project.title[lang]}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Measured outcomes strip */}
          <div className="mt-7 grid grid-cols-1 gap-4 border-y border-zinc-200 dark:border-zinc-800 py-5 sm:grid-cols-3 sm:divide-x sm:divide-zinc-200 dark:sm:divide-zinc-800">
            {project.metrics.map((metric, idx) => (
              <div key={metric.value} className={idx > 0 ? 'sm:pl-5' : ''}>
                <div className="font-mono text-2xl font-semibold text-slate-950 dark:text-zinc-50 tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs text-slate-600 dark:text-zinc-400">
                  {metric.label[lang]}
                </div>
              </div>
            ))}
          </div>

          {/* Meta credits row */}
          <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs text-slate-500 dark:text-zinc-400">
                {UI_COPY.projects.modal.role[lang]}
              </dt>
              <dd className="mt-1 font-medium text-slate-900 dark:text-zinc-100">
                {project.role[lang]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-zinc-400">
                {UI_COPY.projects.modal.duration[lang]}
              </dt>
              <dd className="mt-1 font-medium text-slate-900 dark:text-zinc-100">
                {project.duration[lang]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-zinc-400">
                {UI_COPY.projects.modal.stack[lang]}
              </dt>
              <dd className="mt-1 font-medium text-slate-900 dark:text-zinc-100">
                {project.stack.join(' · ')}
              </dd>
            </div>
          </dl>

          {/* Editorial narrative sections */}
          <div className="mt-8 space-y-6 border-t border-zinc-200 dark:border-zinc-800 pt-7">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-zinc-50">
                {UI_COPY.projects.modal.challenge[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-[15px]">
                {project.challenge[lang]}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-zinc-50">
                {UI_COPY.projects.modal.solution[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-[15px]">
                {project.solution[lang]}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-zinc-50">
                {UI_COPY.projects.modal.architecture[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-[15px]">
                {project.architectureNote[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* Footer action bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 px-6 py-4 sm:px-8">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-zinc-300 transition-colors hover:text-slate-950 dark:hover:text-zinc-50"
          >
            <span>{UI_COPY.projects.modal.viewSource[lang]}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => onDiscussProject(project)}
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-700 dark:hover:bg-blue-500 cursor-pointer"
          >
            {UI_COPY.projects.modal.discussProject[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}
