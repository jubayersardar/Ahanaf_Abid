import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  CAPABILITIES,
  EXPERIENCE_ITEMS,
  PROFILE_DATA,
  UI_COPY,
  type Language,
} from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

export function ResumeModal({ isOpen, lang, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) {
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
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-5 sm:px-8">
          <div>
            <h2
              id="resume-modal-title"
              className="text-xl font-bold tracking-tight text-slate-950"
            >
              {UI_COPY.resume.title[lang]}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {UI_COPY.resume.subtitle[lang]} · {PROFILE_DATA.email}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.projects.modal.close[lang]}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-slate-700 transition-colors hover:bg-zinc-100 hover:text-slate-950 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          <section>
            <h3 className="text-xs font-semibold tracking-wide text-blue-600">
              {UI_COPY.resume.summaryHeading[lang]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {PROFILE_DATA.heroLead[lang]}
            </p>
          </section>

          <section className="mt-7 border-t border-zinc-200 pt-6">
            <h3 className="text-xs font-semibold tracking-wide text-blue-600">
              {UI_COPY.resume.skillsHeading[lang]}
            </h3>
            <div className="mt-3 space-y-2.5 text-sm">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.index}
                  className="flex flex-col gap-1 sm:flex-row sm:gap-4"
                >
                  <span className="min-w-[200px] font-medium text-slate-900">
                    {cap.title[lang]}
                  </span>
                  <span className="font-mono text-xs leading-relaxed text-slate-600">
                    {cap.tools.join(' · ')}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7 border-t border-zinc-200 pt-6">
            <h3 className="text-xs font-semibold tracking-wide text-blue-600">
              {UI_COPY.resume.experienceHeading[lang]}
            </h3>
            <div className="mt-4 space-y-5">
              {EXPERIENCE_ITEMS.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-slate-950">
                      {item.role[lang]}
                    </h4>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {item.organization[lang]} · {item.location[lang]}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.summary[lang]}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7 border-t border-zinc-200 pt-6">
            <h3 className="text-xs font-semibold tracking-wide text-blue-600">
              {UI_COPY.resume.educationHeading[lang]}
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-900">
              {UI_COPY.resume.educationDegree[lang]}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {UI_COPY.resume.educationNote[lang]}
            </p>
          </section>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-zinc-200 bg-zinc-50 px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-600 cursor-pointer"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{UI_COPY.resume.printAction[lang]}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
