/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsAndExperience } from './components/SkillsAndExperience';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import type { Language, PortfolioProject } from './data/portfolio';

export type Theme = 'dark' | 'light';

const THEME_STORAGE_KEY = 'portfolio-theme';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'dark';
  }
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  return stored === 'light' || stored === 'dark' ? stored : 'dark';
}

export default function App() {
  const [lang, setLang] = useState<Language>('bn');
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [prefilledProjectTitle, setPrefilledProjectTitle] = useState<
    string | null
  >(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'bn'
        ? 'আহানাব আবিদ — ওয়েব ডেভেলপমেন্ট, ক্যাপকাট ও এআই ভিডিও ক্রিয়েশন'
        : 'Ahanab Abid — Web Development, CapCut Editing & AI Video Creation';
  }, [lang]);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('contact-name');
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({ preventScroll: true });
      }
    }, 350);
  };

  const handleDiscussProject = (project: PortfolioProject) => {
    setPrefilledProjectTitle(project.title[lang]);
    setSelectedProject(null);
    scrollToContact();
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 transition-colors duration-200 dark:bg-[#09090B] dark:text-zinc-100">
      <Navbar
        lang={lang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onLanguageChange={setLang}
        onContactClick={scrollToContact}
      />

      <main>
        <HeroSection
          lang={lang}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ProjectsSection lang={lang} onSelectProject={setSelectedProject} />
        <SkillsAndExperience lang={lang} />
        <ContactSection
          lang={lang}
          prefilledProjectTitle={prefilledProjectTitle}
        />
      </main>

      <Footer lang={lang} onLanguageChange={setLang} />

      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onDiscussProject={handleDiscussProject}
      />

      <ResumeModal
        isOpen={resumeOpen}
        lang={lang}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
