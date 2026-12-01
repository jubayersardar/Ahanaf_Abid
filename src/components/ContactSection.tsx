import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { PROFILE_DATA, UI_COPY, type Language } from '../data/portfolio';
import {
  validateContactForm,
  type ContactFormValues,
} from '../utils/portfolioLogic';

export interface SubmittedInquiry {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  submittedAt: string;
}

interface ContactSectionProps {
  lang: Language;
  prefilledProjectTitle: string | null;
}

const INITIAL_FORM: ContactFormValues = {
  name: '',
  email: '',
  projectType: 'web-dev',
  message: '',
};

export function ContactSection({
  lang,
  prefilledProjectTitle,
}: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submissions, setSubmissions] = useState<SubmittedInquiry[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (!prefilledProjectTitle) {
      return;
    }
    const promptPrefix =
      lang === 'bn'
        ? `"${prefilledProjectTitle}" এর মতো একটি প্রজেক্ট নিয়ে কথা বলতে চাই। `
        : `I would like to discuss a project similar to "${prefilledProjectTitle}". `;
    setShowSuccess(false);
    setValues((prev) => ({
      ...prev,
      message: prev.message.includes(prefilledProjectTitle)
        ? prev.message
        : `${promptPrefix}${prev.message}`.trim(),
    }));
  }, [prefilledProjectTitle, lang]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE_DATA.email);
      }
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  const handleChange = (
    field: keyof ContactFormValues,
    nextValue: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values, lang);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const now = new Date();
    const formattedTime = now.toLocaleTimeString(
      lang === 'bn' ? 'bn-BD' : 'en-US',
      { hour: '2-digit', minute: '2-digit' }
    );

    const newRecord: SubmittedInquiry = {
      id: `${now.getTime()}`,
      name: values.name.trim(),
      email: values.email.trim(),
      projectType: values.projectType,
      message: values.message.trim(),
      submittedAt: formattedTime,
    };

    setSubmissions((prev) => [newRecord, ...prev]);
    setErrors({});
    setValues(INITIAL_FORM);
    setShowSuccess(true);
  };

  const getProjectTypeLabel = (value: string) => {
    const match = UI_COPY.contact.form.projectTypes.find(
      (item) => item.value === value
    );
    return match ? match.label[lang] : value;
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              {UI_COPY.contact.kicker[lang]}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-4xl [text-wrap:balance]">
              {UI_COPY.contact.heading[lang]}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-zinc-400">
              {UI_COPY.contact.lead[lang]}
            </p>

            <dl className="mt-10 space-y-6 border-t border-zinc-200 dark:border-zinc-800 pt-8 text-sm">
              <div>
                <dt className="text-xs text-slate-500 dark:text-zinc-400">
                  {UI_COPY.contact.directEmail[lang]}
                </dt>
                <dd className="mt-1.5 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE_DATA.email}`}
                    className="font-mono text-sm font-medium text-slate-950 dark:text-zinc-50 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {PROFILE_DATA.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#141418] px-3 py-1 text-xs font-medium text-slate-700 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    {copiedEmail ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{UI_COPY.contact.copied[lang]}</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="h-3.5 w-3.5 text-slate-500 dark:text-zinc-400"
                          aria-hidden="true"
                        />
                        <span>{UI_COPY.contact.copyEmail[lang]}</span>
                      </>
                    )}
                  </button>
                </dd>
              </div>

              <div>
                <dt className="text-xs text-slate-500 dark:text-zinc-400">
                  {UI_COPY.contact.locationLabel[lang]}
                </dt>
                <dd className="mt-1 font-medium text-slate-900 dark:text-zinc-100">
                  {PROFILE_DATA.location[lang]}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-slate-500 dark:text-zinc-400">
                  {UI_COPY.contact.socialLabel[lang]}
                </dt>
                <dd className="mt-2 flex flex-col gap-2">
                  {PROFILE_DATA.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-fit items-center gap-2 text-sm text-slate-700 dark:text-zinc-300 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      <span className="font-medium text-slate-900 dark:text-zinc-100">
                        {social.label}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">
                        {social.handle}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-slate-400 dark:text-zinc-500"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Validated contact form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#09090B] p-6 sm:p-8">
              {showSuccess && submissions[0] ? (
                <div role="status" className="space-y-5 py-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-950 dark:text-zinc-50">
                      {UI_COPY.contact.form.successTitle[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                      {UI_COPY.contact.form.successDescription[lang]}
                    </p>
                  </div>

                  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-5 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-zinc-400">
                      <span className="font-medium text-slate-900 dark:text-zinc-100">
                        {submissions[0].name}
                      </span>
                      <span className="font-mono tabular-nums">
                        {submissions[0].email} · {submissions[0].submittedAt}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                      {getProjectTypeLabel(submissions[0].projectType)}
                    </p>
                    <p className="mt-2 text-slate-700 dark:text-zinc-300">
                      {submissions[0].message}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowSuccess(false)}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-slate-900 dark:bg-zinc-100 px-5 py-2.5 text-sm font-medium text-white dark:text-zinc-950 transition-colors hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white cursor-pointer"
                  >
                    {UI_COPY.contact.form.sendAnother[lang]}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-800 dark:text-zinc-200"
                      >
                        {UI_COPY.contact.form.nameLabel[lang]}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={values.name}
                        onChange={(event) =>
                          handleChange('name', event.target.value)
                        }
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        placeholder={UI_COPY.contact.form.namePlaceholder[lang]}
                        className={`mt-2 min-h-[44px] w-full rounded-lg border bg-white dark:bg-[#141418] px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-rose-500 dark:border-rose-500/80 focus:border-rose-600 focus:ring-rose-500/15'
                            : 'border-zinc-300 dark:border-zinc-700 focus:border-blue-600 dark:focus:border-blue-500 focus:ring-blue-600/15 dark:focus:ring-blue-500/20'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-800 dark:text-zinc-200"
                      >
                        {UI_COPY.contact.form.emailLabel[lang]}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(event) =>
                          handleChange('email', event.target.value)
                        }
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        placeholder={UI_COPY.contact.form.emailPlaceholder[lang]}
                        className={`mt-2 min-h-[44px] w-full rounded-lg border bg-white dark:bg-[#141418] px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-rose-500 dark:border-rose-500/80 focus:border-rose-600 focus:ring-rose-500/15'
                            : 'border-zinc-300 dark:border-zinc-700 focus:border-blue-600 dark:focus:border-blue-500 focus:ring-blue-600/15 dark:focus:ring-blue-500/20'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-sm font-medium text-slate-800 dark:text-zinc-200"
                    >
                      {UI_COPY.contact.form.projectTypeLabel[lang]}
                    </label>
                    <select
                      id="contact-type"
                      name="projectType"
                      value={values.projectType}
                      onChange={(event) =>
                        handleChange('projectType', event.target.value)
                      }
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#141418] px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-blue-600 dark:focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600/15 dark:focus:ring-blue-500/20"
                    >
                      {UI_COPY.contact.form.projectTypes.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-800 dark:text-zinc-200"
                    >
                      {UI_COPY.contact.form.messageLabel[lang]}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(event) =>
                        handleChange('message', event.target.value)
                      }
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder={UI_COPY.contact.form.messagePlaceholder[lang]}
                      className={`mt-2 w-full rounded-lg border bg-white dark:bg-[#141418] px-3.5 py-3 text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 ${
                        errors.message
                          ? 'border-rose-500 dark:border-rose-500/80 focus:border-rose-600 focus:ring-rose-500/15'
                          : 'border-zinc-300 dark:border-zinc-700 focus:border-blue-600 dark:focus:border-blue-500 focus:ring-blue-600/15 dark:focus:ring-blue-500/20'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-700 dark:hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{UI_COPY.contact.form.submit[lang]}</span>
                  </button>
                </form>
              )}

              {/* Session submission history when at least one message was sent */}
              {submissions.length > 0 && !showSuccess && (
                <div className="mt-6 border-t border-zinc-200 dark:border-zinc-800 pt-5">
                  <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                    {UI_COPY.contact.form.recentSubmissions[lang]} (
                    <span className="font-mono tabular-nums">
                      {submissions.length}
                    </span>
                    )
                  </p>
                  <ul className="mt-3 space-y-2">
                    {submissions.map((item) => (
                      <li
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-zinc-400"
                      >
                        <span className="font-medium text-slate-900 dark:text-zinc-100">
                          {item.name} · {getProjectTypeLabel(item.projectType)}
                        </span>
                        <span className="font-mono text-slate-400 dark:text-zinc-500 tabular-nums">
                          {item.submittedAt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
