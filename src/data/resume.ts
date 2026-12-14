// Single source of truth for the resume content.
// Consumed by the web resume (resume.astro), the ATS print version (resume-print.astro),
// the home page and the generated PDFs, so they can never diverge.

import type { Experience, Education } from '../types';

export type Lang = 'fr' | 'en' | 'es';

function pick<T>(data: Record<Lang, T>, lang: string): T {
  return data[lang as Lang] ?? data.en;
}

// ── Date / duration helpers ────────────────────────────────────────────────

function calculateDuration(startDate: string, endDate?: string) {
  const start = new Date(startDate + '-01');
  const end = endDate ? new Date(endDate + '-01') : new Date();
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  if (end.getDate() < start.getDate()) months--;
  if (months < 0) { years--; months += 12; }
  return { years, months };
}

function formatDuration(d: { years: number; months: number }, lang: string): string {
  const units = pick({
    fr: { y: ['an', 'ans'], m: ['mois', 'mois'], and: 'et' },
    en: { y: ['year', 'years'], m: ['month', 'months'], and: 'and' },
    es: { y: ['año', 'años'], m: ['mes', 'meses'], and: 'y' },
  }, lang);
  const parts: string[] = [];
  if (d.years > 0) parts.push(`${d.years} ${units.y[d.years > 1 ? 1 : 0]}`);
  if (d.months > 0) parts.push(`${d.months} ${units.m[d.months > 1 ? 1 : 0]}`);
  if (parts.length === 0) return `1 ${units.m[0]}`;
  return parts.join(` ${units.and} `);
}

const monthNames: Record<Lang, string[]> = {
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['ene.', 'feb.', 'mar.', 'abr.', 'may.', 'jun.', 'jul.', 'ago.', 'sep.', 'oct.', 'nov.', 'dic.'],
};

/** "2022-01" -> "janv. 2022" (shared by web and print resume). */
export function formatDate(dateStr: string, lang: string): string {
  if (!dateStr) return '';
  const [year, month] = dateStr.split('-');
  const months = monthNames[(lang as Lang)] ?? monthNames.en;
  return `${months[parseInt(month, 10) - 1]} ${year}`;
}

// ── Summary ────────────────────────────────────────────────────────────────

const summary: Record<Lang, string[]> = {
  fr: [
    "Full-Stack Software Engineer avec près de 5 ans d'expérience dans la conception, le développement, la modernisation et l'exploitation d'applications en production.",
    "Profil transversal associant architecture logicielle, choix technologiques, développement full-stack, cloud et automatisation, avec une approche orientée livraison de bout en bout.",
    "J'intègre le Spec-Driven Development, les agents IA et les workflows agentiques à mes pratiques d'ingénierie, en conservant la maîtrise des décisions techniques et de la qualité du code.",
    "Mon expérience en gestion de projet et en entrepreneuriat me permet d'aligner les solutions techniques sur les besoins métier.",
  ],
  en: [
    'Full-Stack Software Engineer with close to 5 years of experience designing, building, modernising and operating production applications.',
    'Cross-functional profile combining software architecture, technology choices, full-stack development, cloud and automation, with an end-to-end delivery mindset.',
    'I integrate Spec-Driven Development, AI agents and agentic workflows into my engineering practice, while keeping control of technical decisions and code quality.',
    'My background in project management and entrepreneurship helps me align technical solutions with business needs.',
  ],
  es: [
    'Full-Stack Software Engineer con casi 5 años de experiencia diseñando, desarrollando, modernizando y operando aplicaciones en producción.',
    'Perfil transversal que combina arquitectura de software, elección de tecnologías, desarrollo full-stack, cloud y automatización, con un enfoque de entrega de principio a fin.',
    'Integro el Spec-Driven Development, los agentes de IA y los flujos de trabajo agénticos en mi práctica de ingeniería, manteniendo el control de las decisiones técnicas y de la calidad del código.',
    'Mi experiencia en gestión de proyectos y emprendimiento me permite alinear las soluciones técnicas con las necesidades del negocio.',
  ],
};

export function getResumeSummary(lang: string): string[] {
  return pick(summary, lang);
}

// ── Skills (8 categories, fixed order) ─────────────────────────────────────

export interface SkillGroup {
  key: string;
  label: string;
  items: string[];
  /** Second-level info (tools actually used), rendered as an extra line. */
  tools?: string[];
}

const skillItems = {
  architecture: ['Software Architecture', 'System Design', 'Solution Design', 'API Design', 'Data Modeling', 'Technical Trade-offs', 'Technical Documentation'],
  ai: ['Spec-Driven Development (OpenSpec)', 'AI Coding Agents', 'Agentic Workflows', 'Agent Orchestration', 'Context Engineering', 'Agent Harnesses', 'LLM Integration (OpenAI API)', 'Local LLMs (Ollama)', 'AI Workflow Automation'],
  aiTools: ['Claude Code', 'Codex', 'Gemini', 'ChatGPT', 'Pi', 'Oh My Pi', 'Hermes'],
  cloud: ['AWS', 'CloudFront', 'Docker', 'Linux', 'CI/CD', 'Deployment', 'Cloudflare', 'VPS', 'Caddy', 'Apache', 'Monitoring'],
  backend: ['PHP', 'Laravel', 'Symfony', 'Node.js', 'Fastify', 'Python', 'REST APIs'],
  frontend: ['JavaScript', 'TypeScript', 'Angular', 'Vue', 'Nuxt', 'Astro', 'Tailwind CSS', 'Ionic / Capacitor'],
  data: ['MySQL', 'PostgreSQL', 'Supabase', 'SQL Optimization', 'Memcached', 'Varnish', 'Caching'],
  practices: ['Git', 'Software Testing', 'Acceptance Criteria', 'Code Review', 'Debugging', 'Refactoring', 'Legacy Modernization', 'Production Support', 'SDLC'],
  delivery: ['Business Requirements', 'Requirements Analysis', 'Technical Scoping', 'End-to-End Delivery', 'Project Management', 'Agile', 'Scrum'],
};

const skillLabels: Record<Lang, Record<string, string>> = {
  fr: {
    architecture: 'Architecture & System Design',
    ai: 'IA & ingénierie agentique',
    cloud: 'Cloud & DevOps',
    backend: 'Backend',
    frontend: 'Frontend',
    data: 'Données & performance',
    practices: "Pratiques d'ingénierie",
    delivery: 'Delivery & gestion de projet',
  },
  en: {
    architecture: 'Architecture & System Design',
    ai: 'AI & Agentic Engineering',
    cloud: 'Cloud & DevOps',
    backend: 'Backend',
    frontend: 'Frontend',
    data: 'Data & Performance',
    practices: 'Engineering Practices',
    delivery: 'Delivery & Project Management',
  },
  es: {
    architecture: 'Arquitectura & System Design',
    ai: 'IA e ingeniería agéntica',
    cloud: 'Cloud & DevOps',
    backend: 'Backend',
    frontend: 'Frontend',
    data: 'Datos y rendimiento',
    practices: 'Prácticas de ingeniería',
    delivery: 'Delivery y gestión de proyectos',
  },
};

export function getSkillGroups(lang: string): SkillGroup[] {
  const labels = pick(skillLabels, lang);
  return (['architecture', 'ai', 'cloud', 'backend', 'frontend', 'data', 'practices', 'delivery'] as const).map(key => ({
    key,
    label: labels[key],
    items: skillItems[key],
    ...(key === 'ai' ? { tools: skillItems.aiTools } : {}),
  }));
}

// ── Experience ─────────────────────────────────────────────────────────────

type RawExperience = Omit<Experience, 'duration'>;

const experiences: Record<Lang, RawExperience[]> = {
  en: [
    {
      company: 'Advercity',
      position: 'Full-Stack Developer',
      startDate: '2022-01',
      location: 'France',
      group: 'engineering',
      description: 'Autonomous ownership of about fifteen production applications and websites, some with more than 50,000 visits per day, within a small technical team, from requirements analysis to deployment.',
      technologies: ['PHP', 'Laravel', 'Symfony', 'Doctrine', 'Twig', 'JavaScript', 'Angular', 'Python', 'SQL', 'Docker', 'AWS', 'CloudFront', 'Memcached', 'Varnish', 'Cloudflare'],
      type: 'Full-time',
      sections: [
        {
          title: 'Architecture & performance',
          items: [
            'Database optimisation and multi-level caching (Memcached, Varnish, Cloudflare): database load divided by 4.',
            'Contributed to turning dynamic PHP sites into static sites delivered through AWS CloudFront, to reduce server load.',
          ],
        },
        {
          title: 'Development & modernisation',
          items: [
            'Maintenance, evolution and modernisation (PHP version migrations) of native PHP, Laravel, Symfony and Angular applications.',
            'Back-end and front-end features: business logic, admin interfaces, data processing.',
          ],
        },
        {
          title: 'Cloud & operations',
          items: [
            'Dockerised about ten development environments: reproducible setups and faster onboarding of new developers.',
            'Monitoring, diagnosis and resolution of production incidents on AWS.',
          ],
        },
        {
          title: 'Automation & AI-assisted engineering',
          items: [
            'Python and JavaScript automations (form filling, data processing) saving several hours of manual work.',
            'Spec-Driven Development and AI coding agents applied to existing codebases: specification, assisted implementation, review and validation of generated code.',
          ],
        },
      ],
    },
    {
      company: 'Nateev',
      position: 'E-Commerce Project Manager & Front-End Developer',
      startDate: '2021-01',
      endDate: '2022-01',
      location: 'France',
      group: 'engineering',
      description: 'Management and evolution of e-commerce projects built on a proprietary PHP framework based on CodeIgniter.',
      technologies: ['PHP', 'CodeIgniter 3', 'JavaScript', 'jQuery', 'HTML', 'Sass', 'SQL'],
      type: 'Full-time',
      achievements: [
        'Managed several e-commerce projects from requirements gathering to delivery, within scope and deadlines.',
        'Coordinated clients, developers, designers and SEO teams to streamline communication.',
        'Developed front-end features (JavaScript, jQuery, HTML, Sass), fixed live bugs and ran acceptance testing before each release.',
      ],
    },
    {
      company: 'El Viaje - Mexico',
      position: 'Founder & Restaurant Manager',
      startDate: '2017-01',
      endDate: '2021-01',
      location: 'Mexico',
      group: 'background',
      description: 'Founded and ran a restaurant: concept, recruitment, team management, daily operations and customer experience.',
      technologies: [],
      type: 'Freelance',
    },
    {
      company: 'Ong Conseil',
      position: 'Team Manager',
      startDate: '2015-01',
      endDate: '2017-01',
      location: 'France',
      group: 'background',
      description: 'Led and trained teams of street fundraisers and met financial targets.',
      technologies: [],
      type: 'Full-time',
    },
  ],
  fr: [
    {
      company: 'Advercity',
      position: 'Développeur Full-Stack',
      startDate: '2022-01',
      location: 'France',
      group: 'engineering',
      description: "Prise en charge autonome d'une quinzaine d'applications et de sites en production, dont certains à plus de 50 000 visites par jour, au sein d'une petite équipe technique, de l'analyse du besoin au déploiement.",
      technologies: ['PHP', 'Laravel', 'Symfony', 'Doctrine', 'Twig', 'JavaScript', 'Angular', 'Python', 'SQL', 'Docker', 'AWS', 'CloudFront', 'Memcached', 'Varnish', 'Cloudflare'],
      type: 'Full-time',
      sections: [
        {
          title: 'Architecture & performance',
          items: [
            'Optimisation de la base de données et cache multi-niveaux (Memcached, Varnish, Cloudflare) : charge de la base de données divisée par 4.',
            'Participation à la transformation de sites PHP dynamiques en sites statiques distribués via AWS CloudFront, pour réduire la charge serveur.',
          ],
        },
        {
          title: 'Développement & modernisation',
          items: [
            "Maintenance, évolution et modernisation (migrations de versions PHP) d'applications en PHP natif, Laravel, Symfony et Angular.",
            "Développement de fonctionnalités back-end et front-end : logique métier, interfaces d'administration, traitements de données.",
          ],
        },
        {
          title: 'Cloud & exploitation',
          items: [
            "Dockerisation d'une dizaine d'environnements de développement : environnements reproductibles et intégration des nouveaux développeurs facilitée.",
            "Monitoring, diagnostic et résolution d'incidents de production sur AWS.",
          ],
        },
        {
          title: 'Automatisation & ingénierie assistée par IA',
          items: [
            'Automatisations Python et JavaScript (remplissage de formulaires, traitement de données) économisant plusieurs heures de travail manuel.',
            "Spec-Driven Development et agents de codage appliqués à des bases de code existantes : spécification, implémentation assistée, revue et validation du code généré.",
          ],
        },
      ],
    },
    {
      company: 'Nateev',
      position: 'Chef de Projet E-Commerce & Développeur Front-End',
      startDate: '2021-01',
      endDate: '2022-01',
      location: 'France',
      group: 'engineering',
      description: 'Gestion et évolution de projets e-commerce développés avec un framework PHP propriétaire basé sur CodeIgniter.',
      technologies: ['PHP', 'CodeIgniter 3', 'JavaScript', 'jQuery', 'HTML', 'Sass', 'SQL'],
      type: 'Full-time',
      achievements: [
        'Pilotage de plusieurs projets e-commerce, du recueil du besoin à la livraison, dans le respect du périmètre et des délais.',
        'Coordination entre clients, développeurs, designers et équipes SEO pour fluidifier la communication.',
        'Développement de fonctionnalités front-end (JavaScript, jQuery, HTML, Sass), correction de bugs en production et recettes avant chaque mise en ligne.',
      ],
    },
    {
      company: 'El Viaje - Mexico',
      position: 'Fondateur & Gérant de Restaurant',
      startDate: '2017-01',
      endDate: '2021-01',
      location: 'Mexique',
      group: 'background',
      description: "Création et gestion d'un restaurant : concept, recrutement, management d'équipe, opérations quotidiennes et expérience client.",
      technologies: [],
      type: 'Freelance',
    },
    {
      company: 'Ong Conseil',
      position: 'Team Manager',
      startDate: '2015-01',
      endDate: '2017-01',
      location: 'France',
      group: 'background',
      description: "Encadrement et formation d'équipes de fundraisers, atteinte des objectifs financiers.",
      technologies: [],
      type: 'Full-time',
    },
  ],
  es: [
    {
      company: 'Advercity',
      position: 'Desarrollador Full-Stack',
      startDate: '2022-01',
      location: 'Francia',
      group: 'engineering',
      description: 'Responsable autónomo de unas quince aplicaciones y sitios en producción, algunos con más de 50 000 visitas diarias, en un pequeño equipo técnico, desde el análisis de necesidades hasta el despliegue.',
      technologies: ['PHP', 'Laravel', 'Symfony', 'Doctrine', 'Twig', 'JavaScript', 'Angular', 'Python', 'SQL', 'Docker', 'AWS', 'CloudFront', 'Memcached', 'Varnish', 'Cloudflare'],
      type: 'Full-time',
      sections: [
        {
          title: 'Arquitectura y rendimiento',
          items: [
            'Optimización de la base de datos y caché multinivel (Memcached, Varnish, Cloudflare): carga de la base de datos dividida por 4.',
            'Participación en la transformación de sitios PHP dinámicos en sitios estáticos distribuidos mediante AWS CloudFront, para reducir la carga del servidor.',
          ],
        },
        {
          title: 'Desarrollo y modernización',
          items: [
            'Mantenimiento, evolución y modernización (migraciones de versiones de PHP) de aplicaciones en PHP nativo, Laravel, Symfony y Angular.',
            'Desarrollo de funcionalidades back-end y front-end: lógica de negocio, interfaces de administración, procesamiento de datos.',
          ],
        },
        {
          title: 'Cloud y operaciones',
          items: [
            'Dockerización de unos diez entornos de desarrollo: entornos reproducibles e incorporación más rápida de nuevos desarrolladores.',
            'Monitoreo, diagnóstico y resolución de incidentes de producción en AWS.',
          ],
        },
        {
          title: 'Automatización e ingeniería asistida por IA',
          items: [
            'Automatizaciones en Python y JavaScript (relleno de formularios, procesamiento de datos) que ahorran varias horas de trabajo manual.',
            'Spec-Driven Development y agentes de código aplicados a bases de código existentes: especificación, implementación asistida, revisión y validación del código generado.',
          ],
        },
      ],
    },
    {
      company: 'Nateev',
      position: 'Jefe de Proyecto E-Commerce & Desarrollador Front-End',
      startDate: '2021-01',
      endDate: '2022-01',
      location: 'Francia',
      group: 'engineering',
      description: 'Gestión y evolución de proyectos e-commerce desarrollados con un framework PHP propietario basado en CodeIgniter.',
      technologies: ['PHP', 'CodeIgniter 3', 'JavaScript', 'jQuery', 'HTML', 'Sass', 'SQL'],
      type: 'Full-time',
      achievements: [
        'Gestión de varios proyectos e-commerce desde la recopilación de requisitos hasta la entrega, respetando alcance y plazos.',
        'Coordinación entre clientes, desarrolladores, diseñadores y equipos SEO para agilizar la comunicación.',
        'Desarrollo de funcionalidades front-end (JavaScript, jQuery, HTML, Sass), corrección de errores en producción y pruebas de aceptación antes de cada lanzamiento.',
      ],
    },
    {
      company: 'El Viaje - Mexico',
      position: 'Fundador y Gerente de Restaurante',
      startDate: '2017-01',
      endDate: '2021-01',
      location: 'México',
      group: 'background',
      description: 'Creación y gestión de un restaurante: concepto, contratación, gestión de equipo, operaciones diarias y experiencia del cliente.',
      technologies: [],
      type: 'Freelance',
    },
    {
      company: 'Ong Conseil',
      position: 'Team Manager',
      startDate: '2015-01',
      endDate: '2017-01',
      location: 'Francia',
      group: 'background',
      description: 'Liderazgo y formación de equipos de captadores de fondos, cumpliendo los objetivos financieros.',
      technologies: [],
      type: 'Full-time',
    },
  ],
};

export function getExperiences(lang: string): Experience[] {
  return pick(experiences, lang).map(exp => ({
    ...exp,
    duration: formatDuration(calculateDuration(exp.startDate, exp.endDate), lang),
  }));
}

/** Engineering experiences only (home timeline). */
export function getExperiencesDev(lang: string): Experience[] {
  return getExperiences(lang).filter(exp => exp.group === 'engineering');
}

/** Earlier career (compact block on the resume). */
export function getBackgroundExperiences(lang: string): Experience[] {
  return getExperiences(lang).filter(exp => exp.group === 'background');
}

// ── Projects ───────────────────────────────────────────────────────────────

export interface ResumeProject {
  id: 'voyalib' | 'imgnote';
  name: string;
  tag: string;
  url: string;
  description: string;
  stack: string[];
}

const resumeProjects: Record<Lang, ResumeProject[]> = {
  en: [
    {
      id: 'voyalib', name: 'Voyalib', tag: 'AI & SaaS Engineering', url: 'https://voyalib.com',
      description: 'AI-assisted travel planning web app: itinerary generation through the OpenAI API, Nuxt front end and Fastify back end.',
      stack: ['LLM Integration', 'API Design', 'Fastify', 'Nuxt', 'TypeScript'],
    },
    {
      id: 'imgnote', name: 'ImgNote', tag: 'Product Engineering', url: 'https://imgnote.app',
      description: 'Online tool to annotate screenshots and images in the browser (arrows, text, shapes, blur, crop): Astro landing page and Angular editor app.',
      stack: ['Angular', 'Astro', 'Canvas', 'Frontend Architecture', 'Tailwind CSS'],
    },
  ],
  fr: [
    {
      id: 'voyalib', name: 'Voyalib', tag: 'AI & SaaS Engineering', url: 'https://voyalib.com',
      description: "Application web de planification de voyage assistée par IA : génération d'itinéraires via l'API OpenAI, frontend Nuxt et backend Fastify.",
      stack: ['LLM Integration', 'API Design', 'Fastify', 'Nuxt', 'TypeScript'],
    },
    {
      id: 'imgnote', name: 'ImgNote', tag: 'Product Engineering', url: 'https://imgnote.app',
      description: "Outil en ligne d'annotation de captures d'écran et d'images dans le navigateur (flèches, texte, formes, flou, recadrage) : landing page Astro et éditeur Angular.",
      stack: ['Angular', 'Astro', 'Canvas', 'Frontend Architecture', 'Tailwind CSS'],
    },
  ],
  es: [
    {
      id: 'voyalib', name: 'Voyalib', tag: 'AI & SaaS Engineering', url: 'https://voyalib.com',
      description: 'Aplicación web de planificación de viajes asistida por IA: generación de itinerarios mediante la API de OpenAI, frontend Nuxt y backend Fastify.',
      stack: ['LLM Integration', 'API Design', 'Fastify', 'Nuxt', 'TypeScript'],
    },
    {
      id: 'imgnote', name: 'ImgNote', tag: 'Product Engineering', url: 'https://imgnote.app',
      description: 'Herramienta en línea para anotar capturas de pantalla e imágenes en el navegador (flechas, texto, formas, desenfoque, recorte): landing page Astro y editor Angular.',
      stack: ['Angular', 'Astro', 'Canvas', 'Frontend Architecture', 'Tailwind CSS'],
    },
  ],
};

export function getResumeProjects(lang: string): ResumeProject[] {
  return pick(resumeProjects, lang);
}

// ── Education & certifications ─────────────────────────────────────────────

const education: Record<Lang, Education[]> = {
  en: [{ title: 'Professional Certification in Web and Mobile Web Development - RNCP Level 5', subtitle: '(Bac+2)', institution: 'Human Booster', degree: '', field: '', startDate: '', endDate: '' }],
  fr: [{ title: 'Titre professionnel Développeur Web et Web Mobile - RNCP niveau 5', subtitle: '(Bac+2)', institution: 'Human Booster', degree: '', field: '', startDate: '', endDate: '' }],
  es: [{ title: 'Título profesional de Desarrollo Web y Web Móvil - RNCP nivel 5', subtitle: '(Bac+2)', institution: 'Human Booster', degree: '', field: '', startDate: '', endDate: '' }],
};

export function getEducation(lang: string = 'en'): Education[] {
  return pick(education, lang);
}

export interface Certification {
  label: string;
  url?: string;
  status: 'obtained' | 'in-progress';
  /** Extra info, e.g. expected date for in-progress certifications. */
  note?: string;
}

const certifications: Record<Lang, Certification[]> = {
  en: [
    { label: 'Professional Scrum Master I (PSM I)', status: 'obtained' },
    { label: 'EF SET English Certificate C2 Proficient', url: 'https://cert.efset.org/en/7dN2sm', status: 'obtained' },
    { label: 'AWS Certified Solutions Architect – Associate', status: 'in-progress', note: 'in preparation, by January 2027' },
    { label: 'AWS Certified CloudOps Engineer – Associate', status: 'in-progress', note: 'in preparation, by January 2027' },
  ],
  fr: [
    { label: 'Professional Scrum Master I (PSM I)', status: 'obtained' },
    { label: 'EF SET English Certificate C2 Proficient', url: 'https://cert.efset.org/en/7dN2sm', status: 'obtained' },
    { label: 'AWS Certified Solutions Architect – Associate', status: 'in-progress', note: "en préparation, d'ici janvier 2027" },
    { label: 'AWS Certified CloudOps Engineer – Associate', status: 'in-progress', note: "en préparation, d'ici janvier 2027" },
  ],
  es: [
    { label: 'Professional Scrum Master I (PSM I)', status: 'obtained' },
    { label: 'EF SET English Certificate C2 Proficient', url: 'https://cert.efset.org/en/7dN2sm', status: 'obtained' },
    { label: 'AWS Certified Solutions Architect – Associate', status: 'in-progress', note: 'en preparación, para enero de 2027' },
    { label: 'AWS Certified CloudOps Engineer – Associate', status: 'in-progress', note: 'en preparación, para enero de 2027' },
  ],
};

export function getCertifications(lang: string): Certification[] {
  return pick(certifications, lang);
}

/** Section labels shared by the web and print resume. */
export interface ResumeLabels {
  summary: string;
  skills: string;
  tools: string;
  experience: string;
  earlierCareer: string;
  projects: string;
  education: string;
  certifications: string;
  obtained: string;
  inProgress: string;
  languages: string;
  present: string;
  contact: string;
}

const resumeLabels: Record<Lang, ResumeLabels> = {
  fr: { summary: 'Résumé professionnel', skills: 'Compétences techniques', tools: 'Outils', experience: 'Expérience professionnelle', earlierCareer: 'Parcours antérieur', projects: 'Projets', education: 'Formation', certifications: 'Certifications', obtained: 'Obtenues', inProgress: 'En préparation', languages: 'Langues', present: "Aujourd'hui", contact: 'Contact' },
  en: { summary: 'Professional Summary', skills: 'Technical Skills', tools: 'Tools', experience: 'Professional Experience', earlierCareer: 'Earlier Career', projects: 'Projects', education: 'Education', certifications: 'Certifications', obtained: 'Obtained', inProgress: 'In progress', languages: 'Languages', present: 'Present', contact: 'Contact' },
  es: { summary: 'Resumen profesional', skills: 'Competencias técnicas', tools: 'Herramientas', experience: 'Experiencia profesional', earlierCareer: 'Trayectoria anterior', projects: 'Proyectos', education: 'Formación', certifications: 'Certificaciones', obtained: 'Obtenidas', inProgress: 'En preparación', languages: 'Idiomas', present: 'Actualidad', contact: 'Contacto' },
};

export function getResumeLabels(lang: string): ResumeLabels {
  return pick(resumeLabels, lang);
}
