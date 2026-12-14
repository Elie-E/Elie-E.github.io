import type { MarkdownHeading } from 'astro';

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

export const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '/flags/gb.png' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '/flags/fr.png' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '/flags/es.png' },
];

export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  canonical?: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  tagline: string;
  email: string;
  linkedin: string;
  github: string;
  website: string;
  location: string;
  bio: string;
  languages: string[];
  certifications: { label: string; url?: string }[];
}

export interface IntroTextData {
  title: string;
  firstParagraph: string;
  secondParagraph: string;
}

export interface ServiceSectionContent {
  title: string,
  subtitle: string,
  text: string,
  label1: {
    title: string,
    description: string,
    icon: string
  },
  label2: {
    title: string,
    description: string,
    icon: string
  },
  label3: {
    title: string,
    description: string,
    icon: string
  },
  label4: {
    title: string,
    description: string,
    icon: string
  }
}

export interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  location: string;
  description: string;
  technologies: string[];
  duration: string;
  type: 'CDI' | 'Freelance' | 'Stage' | 'Internship' | 'Full-time';
  /** 'engineering' = software roles, 'background' = earlier career (compact on the CV). */
  group?: 'engineering' | 'background';
  achievements?: string[];
  /** Achievements grouped by theme (used for the main engineering role). */
  sections?: { title: string; items: string[] }[];
}

export interface Education {
  title: string;
  subtitle: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  grade?: string;
  location?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image?: string;
  github?: string;
  demo?: string;
  featured: boolean;
  category: 'web' | 'mobile' | 'ai' | 'backend' | 'frontend' | 'fullstack';
}

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  publishDate: string;
  tags: string[];
  featured: boolean;
  readingTime: number;
  content: string;
}

export interface Translation {
  [key: string]: string;
}

export interface PageTranslations {
  [language: string]: Translation;
}
