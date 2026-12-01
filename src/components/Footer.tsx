import { PROFILE_DATA, UI_COPY, type Language } from '../data/portfolio';

interface FooterProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Footer({ lang, onLanguageChange }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#09090B] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-zinc-100">
            {PROFILE_DATA.name[lang]}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
            © 2026 {PROFILE_DATA.name[lang]} · {UI_COPY.footer.rights[lang]} ·{' '}
            {UI_COPY.footer.prototypeNote[lang]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600 dark:text-zinc-400">
          <a
            href="#projects"
            className="transition-colors hover:text-slate-950 dark:hover:text-zinc-100"
          >
            {UI_COPY.nav.projects[lang]}
          </a>
          <a
            href="#skills"
            className="transition-colors hover:text-slate-950 dark:hover:text-zinc-100"
          >
            {UI_COPY.nav.skills[lang]}
          </a>
          <a
            href="#experience"
            className="transition-colors hover:text-slate-950 dark:hover:text-zinc-100"
          >
            {UI_COPY.nav.experience[lang]}
          </a>
          <a
            href="#contact"
            className="transition-colors hover:text-slate-950 dark:hover:text-zinc-100"
          >
            {UI_COPY.nav.contactCta[lang]}
          </a>
          <button
            type="button"
            onClick={() => onLanguageChange(lang === 'bn' ? 'en' : 'bn')}
            className="text-blue-600 dark:text-blue-400 underline decoration-blue-600/30 dark:decoration-blue-400/30 underline-offset-4 transition-colors hover:text-blue-700 dark:hover:text-blue-300 cursor-pointer"
          >
            {lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
          </button>
        </div>
      </div>
    </footer>
  );
}
