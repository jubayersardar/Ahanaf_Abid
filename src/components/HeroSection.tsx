import { ArrowDownRight, FileText } from 'lucide-react';
import {
  PROFILE_DATA,
  UI_COPY,
  type Language,
} from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  onOpenResume: () => void;
}

export function HeroSection({
  lang,
  onOpenResume,
}: HeroSectionProps) {
  return (
    <section id="top" className="scroll-mt-20 pt-8 pb-12 lg:pt-12 lg:pb-16">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/*
          Responsive layout:
          - Mobile (< lg): Centered monograph flow — Top heading -> Centered portrait -> Bottom copy & CTAs
          - Desktop (lg+): Original 2-column split-screen — Left column (7 cols) text & CTAs, Right column (5 cols) portrait
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:items-stretch lg:gap-x-12">
          {/* 1. Kicker + Headline (top on mobile, top-left on desktop) */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:items-start lg:text-left">
            <p className="text-sm font-medium text-slate-600 dark:text-zinc-400">
              <span>{PROFILE_DATA.role[lang]}</span>
              <span
                className="mx-2 text-zinc-400 dark:text-zinc-600"
                aria-hidden="true"
              >
                ·
              </span>
              <span>{PROFILE_DATA.location[lang]}</span>
            </p>

            <h1 className="mt-4 max-w-2xl text-[clamp(2rem,3.9vw,3.35rem)] leading-[1.14] font-bold tracking-tight text-slate-950 [text-wrap:balance] lg:mt-6 dark:text-zinc-50">
              {PROFILE_DATA.heroHeadline[lang]}
            </h1>
          </div>

          {/* 2. Portrait (middle & centered on mobile, full-height right column on desktop) */}
          <div className="mt-8 flex justify-center lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mt-0">
            <figure className="flex h-full w-full max-w-[340px] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white sm:max-w-[380px] lg:max-w-none dark:border-zinc-800 dark:bg-[#111114]">
              <div className="relative h-[340px] w-full flex-1 overflow-hidden bg-black sm:h-[390px] lg:h-[420px]">
                <ResilientImage
                  src={PROFILE_DATA.portraitImage}
                  alt={PROFILE_DATA.portraitAlt[lang]}
                  fallbackTitle={PROFILE_DATA.name[lang]}
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
              <figcaption className="border-t border-zinc-200 bg-white px-5 py-3 text-center text-xs text-slate-500 lg:text-left dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-400">
                {PROFILE_DATA.portraitCaption[lang]}
              </figcaption>
            </figure>
          </div>

          {/* 3. Lead copy, CTAs & availability (below portrait on mobile, lower-left on desktop) */}
          <div className="mt-8 flex flex-col items-center justify-between text-center lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:items-stretch lg:text-left">
            <div className="flex flex-col items-center lg:items-start">
              <p className="max-w-[64ch] text-base leading-[1.7] text-slate-600 sm:text-[17px] lg:mt-5 dark:text-zinc-300">
                {PROFILE_DATA.heroLead[lang]}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:mt-8 lg:justify-start">
                <a
                  href="#projects"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span>{UI_COPY.hero.primaryCta[lang]}</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                >
                  <FileText
                    className="h-4 w-4 text-slate-500 dark:text-zinc-400"
                    aria-hidden="true"
                  />
                  <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                </button>
              </div>
            </div>

            <div className="mt-8 w-full border-t border-zinc-200 pt-4 text-sm text-slate-600 dark:border-zinc-800 dark:text-zinc-400">
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:justify-between">
                <span>{PROFILE_DATA.availability[lang]}</span>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="font-mono text-xs font-medium text-slate-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-blue-600 hover:decoration-blue-600 dark:text-zinc-200 dark:decoration-zinc-700 dark:hover:text-blue-400 dark:hover:decoration-blue-400"
                >
                  {PROFILE_DATA.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle editorial marquee ribbon divider */}
      <div
        aria-hidden="true"
        className="mt-12 overflow-hidden border-y border-zinc-200/80 bg-white py-3.5 text-xs font-medium tracking-wide text-slate-500 dark:border-zinc-800/80 dark:bg-[#111114] dark:text-zinc-400"
      >
        <div className="marquee-track">
          <span className="px-6 whitespace-nowrap">{UI_COPY.marquee[lang]}</span>
          <span className="px-6 whitespace-nowrap">{UI_COPY.marquee[lang]}</span>
          <span className="px-6 whitespace-nowrap">{UI_COPY.marquee[lang]}</span>
          <span className="px-6 whitespace-nowrap">{UI_COPY.marquee[lang]}</span>
        </div>
      </div>
    </section>
  );
}
