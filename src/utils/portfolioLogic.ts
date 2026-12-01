import type { Language, PortfolioProject, ProjectCategory } from '../data/portfolio';

export interface ContactFormValues {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export function filterProjects(
  projects: PortfolioProject[],
  category: ProjectCategory,
  searchQuery: string
): PortfolioProject[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title.bn,
      project.title.en,
      project.subtitle.bn,
      project.subtitle.en,
      project.summary.bn,
      project.summary.en,
      project.categoryLabel.bn,
      project.categoryLabel.en,
      project.year,
      ...project.stack,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getProjectCountByCategory(
  projects: PortfolioProject[]
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    all: projects.length,
    web: 0,
    capcut: 0,
    'ai-video': 0,
  };

  for (const project of projects) {
    counts[project.category] += 1;
  }

  return counts;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues,
  lang: Language
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name =
      lang === 'bn'
        ? 'অনুগ্রহ করে আপনার পুরো নাম লিখুন (কমপক্ষে ২ অক্ষর)।'
        : 'Please enter your full name (at least 2 characters).';
  }

  if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email =
      lang === 'bn'
        ? 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।'
        : 'Please enter a valid email address.';
  }

  if (!values.projectType.trim()) {
    errors.projectType =
      lang === 'bn'
        ? 'অনুগ্রহ করে প্রজেক্টের ধরন নির্বাচন করুন।'
        : 'Please choose a project type.';
  }

  if (trimmedMessage.length < 10) {
    errors.message =
      lang === 'bn'
        ? 'অনুগ্রহ করে প্রজেক্ট সম্পর্কে কমপক্ষে ১০ অক্ষর লিখুন।'
        : 'Please provide at least 10 characters describing your project.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
