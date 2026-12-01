import {
  CAPABILITIES,
  EXPERIENCE_ITEMS,
  PROFILE_DATA,
  TESTIMONIALS,
  UI_COPY,
  type Language,
} from '../data/portfolio';

interface SkillsAndExperienceProps {
  lang: Language;
}

export function SkillsAndExperience({ lang }: SkillsAndExperienceProps) {
  return (
    <>
      {/* Core Capabilities & Engineering Stack */}
      <section
        id="skills"
        className="scroll-mt-20 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              {UI_COPY.skills.kicker[lang]}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-4xl [text-wrap:balance]">
              {UI_COPY.skills.heading[lang]}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-zinc-400">
              {UI_COPY.skills.lead[lang]}
            </p>
          </div>

          {/* Balanced 3-column architectural grid for the 3 core services */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {CAPABILITIES.map((item, idx) => (
              <div
                key={item.index}
                className={`py-8 ${
                  idx === 0
                    ? 'lg:pr-8'
                    : idx === CAPABILITIES.length - 1
                      ? 'lg:pl-8'
                      : 'lg:px-8'
                }`}
              >
                <h3 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-zinc-50">
                  <span className="mr-2 font-mono text-sm font-medium text-blue-600 dark:text-blue-400 tabular-nums">
                    {item.index}.
                  </span>
                  {item.title[lang]}
                </h3>

                <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-[15px]">
                  {item.description[lang]}
                </p>

                {/* Unboxed tech/tool stack with clean typographic separators */}
                <p className="mt-5 font-mono text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
                  {item.tools.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline & About */}
      <section
        id="experience"
        className="scroll-mt-20 border-t border-zinc-200 dark:border-zinc-800 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              {UI_COPY.experience.kicker[lang]}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-4xl [text-wrap:balance]">
              {UI_COPY.experience.heading[lang]}
            </h2>
          </div>

          <div className="mt-10 divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
            {EXPERIENCE_ITEMS.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-3">
                  <p className="font-mono text-sm font-medium text-slate-500 dark:text-zinc-400 tabular-nums">
                    {item.period}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                    {item.location[lang]}
                  </p>
                </div>

                <div className="lg:col-span-9">
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-zinc-50">
                    {item.role[lang]}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                    {item.organization[lang]}
                  </p>
                  <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-[15px]">
                    {item.summary[lang]}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-zinc-300">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight.en}
                        className="flex items-start gap-2.5 leading-relaxed"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400 dark:bg-zinc-500"
                          aria-hidden="true"
                        />
                        <span>{highlight[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* About statement + Adjacent Attributable Endorsements */}
          <div
            id="about"
            className="scroll-mt-24 mt-16 grid grid-cols-1 gap-12 pt-4 lg:mt-20 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                {UI_COPY.nav.about[lang]}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-3xl [text-wrap:balance]">
                {PROFILE_DATA.aboutHeading[lang]}
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-[1.75] text-slate-600 dark:text-zinc-400 sm:text-[15px]">
                {PROFILE_DATA.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph.en}>{paragraph[lang]}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-slate-500 dark:text-zinc-400">
                {UI_COPY.experience.testimonialsHeading[lang]}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {TESTIMONIALS.map((item) => (
                  <blockquote
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-6"
                  >
                    <div>
                      <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        {item.outcome[lang]}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                        “{item.quote[lang]}”
                      </p>
                    </div>

                    <footer className="mt-6 border-t border-zinc-100 dark:border-zinc-800/80 pt-4">
                      <div className="text-sm font-semibold text-slate-950 dark:text-zinc-50">
                        {item.author[lang]}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                        {item.role[lang]} · {item.organization[lang]}
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
