import { type PersonalInfo, type Education, type Project, type BlogPost } from '../types';
import { formatDate, getExperiences, getExperiencesDev, getBackgroundExperiences, getEducation, getResumeSummary, getSkillGroups, getResumeProjects, getCertifications, getResumeLabels } from './resume';

export { formatDate, getExperiences, getExperiencesDev, getBackgroundExperiences, getEducation, getResumeSummary, getSkillGroups, getResumeProjects, getCertifications, getResumeLabels };

// Testimonial type definition
export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  image: string;
  rating: number;
  clientSince: string;
  projectType: string;
  testimonial: string;
  fullTestimonial: string;
  projectUrl?: string;
}

// Journey Storytelling Content
const journeyTranslations = {
  en: {
    title: 'My Journey',
    subtitle: 'Before becoming a full-stack developer, I worked in project management, team leadership and entrepreneurship. This helps me understand business constraints, communicate clearly and build solutions that are useful beyond the code.',
    story: [
      { year: '2013-2015', title: 'Globe Trotter', description: 'Traveled and worked across Europe and the Americas, developing adaptability, independence and intercultural communication skills.', icon: '✈️' },
      { year: '2015-2017', title: 'Team Manager', description: 'Led teams of street fundraisers at Ong Conseil, ensuring achievement of financial targets.', icon: '👥' },
      { year: '2017-2021', title: 'Founder & Restaurant Manager', description: 'Created El Viaje - Mexico from scratch. Managed daily operations, staff and guest experience.', icon: '🍽️' },
      { year: '2021-2022', title: 'E-Commerce Project Manager', description: 'Led and coordinated e-commerce website projects at Nateev, from conception to delivery.', icon: '🛒' },
      { year: '2022-Present', title: 'Full-Stack Developer', description: 'Building efficient web applications at Advercity with PHP, Laravel, Angular and more.', icon: '💻' },
    ],
    ctaTitle: 'Ready to collaborate?',
    ctaDescription: 'Autonomous, professional and always eager to take on new challenges.',
    ctaButton: 'Get in Touch'
  },
  fr: {
    title: 'Mon Parcours',
    subtitle: '',
    story: [
      { year: '2013-2015', title: 'Globe Trotteur', description: 'Voyage et travail en Europe et en Amérique, développement de l\'adaptabilité, de l\'autonomie et de compétences interculturelles.', icon: '✈️' },
      { year: '2015-2017', title: 'Team Manager', description: 'Encadrement d\'équipes de fundraiseurs chez Ong Conseil, avec atteinte des objectifs financiers.', icon: '👥' },
      { year: '2017-2021', title: 'Fondateur & Gérant', description: 'Création du restaurant El Viaje - Mexico. Gestion des opérations quotidiennes, équipes et satisfaction clients.', icon: '🍽️' },
      { year: '2021-2022', title: 'Chef de Projet E-Commerce', description: 'Coordination des projets e-commerce chez Nateev, de la conception à la livraison finale.', icon: '🛒' },
      { year: '2022-Présent', title: 'Développeur Full-Stack', description: 'Développement d\'applications web efficaces chez Advercity avec PHP, Laravel, Angular et plus.', icon: '💻' },
    ],
    ctaTitle: 'Prêt à collaborer ?',
    ctaDescription: 'Autonome, professionnel et toujours prêt à relever de nouveaux défis.',
    ctaButton: 'Contactez-moi'
  },
  es: {
    title: 'Mi Trayectoria',
    subtitle: '',
    story: [
      { year: '2013-2015', title: 'Trotamundos', description: 'Viajé y trabajé por Europa y las Américas, desarrollando adaptabilidad, autonomía y habilidades de comunicación intercultural.', icon: '✈️' },
      { year: '2015-2017', title: 'Team Manager', description: 'Lideré equipos de captadores de fondos en Ong Conseil, asegurando el logro de los objetivos financieros.', icon: '👥' },
      { year: '2017-2021', title: 'Fundador y Gerente', description: 'Creé el restaurante El Viaje - Mexico desde cero. Gestioné las operaciones diarias, personal y experiencia de los clientes.', icon: '🍽️' },
      { year: '2021-2022', title: 'Jefe de Proyecto E-Commerce', description: 'Coordiné proyectos de e-commerce en Nateev, desde la concepción hasta la entrega final.', icon: '🛒' },
      { year: '2022-Presente', title: 'Desarrollador Full-Stack', description: 'Construcción de aplicaciones web eficientes en Advercity con PHP, Laravel, Angular y más.', icon: '💻' },
    ],
    ctaTitle: '¿Listo para colaborar?',
    ctaDescription: 'Autónomo, profesional y siempre listo para nuevos desafíos.',
    ctaButton: 'Contáctame'
  }
};

// Contact Information
const contactInfo = {
  email: '',
  linkedin: 'https://linkedin.com/in/alban-augier-a64297108/',
  github: 'https://github.com/Elie-E',
  website: 'https://elie-e.github.io/',
  location: 'France / Mexique',
  phone: ''
};

// ── Positioning ────────────────────────────────────────────────────────────
// Full-Stack Software Engineer · Architecture · Cloud · AI Engineering
// "From problem to production."

const JOB_TITLE = 'Full-Stack Software Engineer';
const SUBTITLE = 'Architecture · Cloud · AI Engineering';
const TAGLINES = { en: 'From problem to production.', fr: 'Du problème à la production.', es: 'Del problema a producción.' };

// Hero text (2 short paragraphs). Also used as the meta / JSON-LD description.
const heroContentTranslations = {
  en: {
    roleTitle: JOB_TITLE,
    tagline: SUBTITLE,
    headline: TAGLINES.en,
    intro: [
      'I design, build and deploy software systems end to end, combining business understanding, architecture choices and software engineering.',
      'My approach integrates Spec-Driven Development, AI agents and automation to deliver reliable, maintainable solutions that fit real needs.',
    ],
    tags: ['System Design', 'Spec-Driven Development', 'Agentic Engineering', 'Cloud & DevOps'],
    ctaResume: 'View my resume',
    ctaProjects: 'See my projects',
    available: 'Open to opportunities',
  },
  fr: {
    roleTitle: JOB_TITLE,
    tagline: SUBTITLE,
    headline: TAGLINES.fr,
    intro: [
      "Je conçois, développe et déploie des systèmes logiciels de bout en bout, en associant compréhension métier, choix d'architecture et ingénierie logicielle.",
      "Mon approche intègre le Spec-Driven Development, les agents IA et l'automatisation pour livrer des solutions fiables, maintenables et adaptées aux besoins réels.",
    ],
    tags: ['System Design', 'Spec-Driven Development', 'Agentic Engineering', 'Cloud & DevOps'],
    ctaResume: 'Voir mon CV',
    ctaProjects: 'Découvrir mes projets',
    available: 'Disponible pour de nouvelles opportunités',
  },
  es: {
    roleTitle: JOB_TITLE,
    tagline: SUBTITLE,
    headline: TAGLINES.es,
    intro: [
      'Diseño, desarrollo y despliego sistemas de software de principio a fin, combinando comprensión del negocio, decisiones de arquitectura e ingeniería de software.',
      'Mi enfoque integra el Spec-Driven Development, los agentes de IA y la automatización para entregar soluciones fiables, mantenibles y adaptadas a las necesidades reales.',
    ],
    tags: ['System Design', 'Spec-Driven Development', 'Agentic Engineering', 'Cloud & DevOps'],
    ctaResume: 'Ver mi currículum',
    ctaProjects: 'Descubrir mis proyectos',
    available: 'Disponible para nuevas oportunidades',
  },
};

// Hero side card: key technologies per domain (second-level info, not the identity)
const heroStackTranslations = {
  en: {
    rows: [
      { label: 'Architecture', color: 'blue', items: ['System Design', 'API Design', 'Data Modeling', 'Technical Decisions'] },
      { label: 'Full-Stack', color: 'emerald', items: ['PHP / Laravel', 'TypeScript', 'Angular', 'Vue / Nuxt', 'Node.js'] },
      { label: 'AI & Agentic', color: 'violet', items: ['Spec-Driven Development', 'Claude Code', 'Codex', 'Agent Orchestration', 'LLM Integration'] },
      { label: 'Cloud & DevOps', color: 'orange', items: ['AWS', 'Docker', 'Linux', 'CI/CD', 'Cloudflare'] },
    ],
  },
  fr: {
    rows: [
      { label: 'Architecture', color: 'blue', items: ['System Design', 'API Design', 'Data Modeling', 'Technical Decisions'] },
      { label: 'Full-Stack', color: 'emerald', items: ['PHP / Laravel', 'TypeScript', 'Angular', 'Vue / Nuxt', 'Node.js'] },
      { label: 'IA & Agentique', color: 'violet', items: ['Spec-Driven Development', 'Claude Code', 'Codex', 'Agent Orchestration', 'LLM Integration'] },
      { label: 'Cloud & DevOps', color: 'orange', items: ['AWS', 'Docker', 'Linux', 'CI/CD', 'Cloudflare'] },
    ],
  },
  es: {
    rows: [
      { label: 'Arquitectura', color: 'blue', items: ['System Design', 'API Design', 'Data Modeling', 'Technical Decisions'] },
      { label: 'Full-Stack', color: 'emerald', items: ['PHP / Laravel', 'TypeScript', 'Angular', 'Vue / Nuxt', 'Node.js'] },
      { label: 'IA y agéntica', color: 'violet', items: ['Spec-Driven Development', 'Claude Code', 'Codex', 'Agent Orchestration', 'LLM Integration'] },
      { label: 'Cloud y DevOps', color: 'orange', items: ['AWS', 'Docker', 'Linux', 'CI/CD', 'Cloudflare'] },
    ],
  },
};

// Personal information translations
const personalInfoTranslations = {
  en: { languages: ['French (Native)', 'English (C2)', 'Spanish (Professional)'] },
  fr: { languages: ['Français (Natif)', 'Anglais (C2)', 'Espagnol (Professionnel)'] },
  es: { languages: ['Francés (Nativo)', 'Inglés (C2)', 'Español (Profesional)'] },
};

// The 4 domains (home, resume, LinkedIn use the same wording)
const domainsTranslations = {
  en: {
    title: 'Four areas of expertise',
    subtitle: 'Technology is a choice, not an identity.',
    items: [
      { title: 'Architecture & System Design', description: 'Designing coherent systems, analysing constraints and choosing the right technologies.', keywords: ['Software Architecture', 'API Design', 'Technical Decisions', 'Data Modeling'], icon: '🏗️' },
      { title: 'Full-Stack Software Engineering', description: 'Building, modernising and maintaining reliable, evolvable applications.', keywords: ['Backend', 'Frontend', 'APIs', 'Databases', 'Software Quality'], icon: '🧩' },
      { title: 'AI & Agentic Engineering', description: 'Bringing AI into the development cycle: specifications, coding agents, LLM integration and workflow automation.', keywords: ['Spec-Driven Development', 'Agent Orchestration', 'Agent Harnesses', 'Automation'], icon: '🤖' },
      { title: 'Cloud & DevOps', description: 'Deploying, operating and optimising applications in production.', keywords: ['AWS', 'Docker', 'Linux', 'CI/CD', 'Monitoring', 'Performance'], icon: '☁️' },
    ],
  },
  fr: {
    title: "Quatre domaines d'expertise",
    subtitle: 'La technologie est un choix, pas une identité.',
    items: [
      { title: 'Architecture & System Design', description: 'Concevoir des systèmes cohérents, analyser les contraintes et choisir les technologies adaptées.', keywords: ['Software Architecture', 'API Design', 'Technical Decisions', 'Data Modeling'], icon: '🏗️' },
      { title: 'Full-Stack Software Engineering', description: 'Développer, moderniser et maintenir des applications fiables et évolutives.', keywords: ['Backend', 'Frontend', 'APIs', 'Databases', 'Software Quality'], icon: '🧩' },
      { title: 'AI & Agentic Engineering', description: "Intégrer l'IA au cycle de développement : spécifications, agents de codage, intégration de LLM et automatisation de workflows.", keywords: ['Spec-Driven Development', 'Agent Orchestration', 'Agent Harnesses', 'Automation'], icon: '🤖' },
      { title: 'Cloud & DevOps', description: 'Déployer, exploiter et optimiser des applications en production.', keywords: ['AWS', 'Docker', 'Linux', 'CI/CD', 'Monitoring', 'Performance'], icon: '☁️' },
    ],
  },
  es: {
    title: 'Cuatro áreas de especialización',
    subtitle: 'La tecnología es una elección, no una identidad.',
    items: [
      { title: 'Arquitectura & System Design', description: 'Diseñar sistemas coherentes, analizar las restricciones y elegir las tecnologías adecuadas.', keywords: ['Software Architecture', 'API Design', 'Technical Decisions', 'Data Modeling'], icon: '🏗️' },
      { title: 'Full-Stack Software Engineering', description: 'Desarrollar, modernizar y mantener aplicaciones fiables y evolutivas.', keywords: ['Backend', 'Frontend', 'APIs', 'Databases', 'Software Quality'], icon: '🧩' },
      { title: 'AI & Agentic Engineering', description: 'Integrar la IA en el ciclo de desarrollo: especificaciones, agentes de código, integración de LLM y automatización de flujos de trabajo.', keywords: ['Spec-Driven Development', 'Agent Orchestration', 'Agent Harnesses', 'Automation'], icon: '🤖' },
      { title: 'Cloud & DevOps', description: 'Desplegar, operar y optimizar aplicaciones en producción.', keywords: ['AWS', 'Docker', 'Linux', 'CI/CD', 'Monitoring', 'Performance'], icon: '☁️' },
    ],
  },
};

// "From specification to production": what agents do vs. what I decide
const methodTranslations = {
  en: {
    label: 'FROM SPECIFICATION TO PRODUCTION',
    title: 'AI-augmented engineering, human-driven decisions.',
    description: 'Agents take part in analysis, planning, implementation and validation. Architecture decisions, technical trade-offs and accountability for the result stay human. I design and write code myself: agents amplify my work, they do not replace it.',
    agentsLabel: 'AI agents',
    meLabel: 'Me',
    steps: [
      { name: 'Understand', agents: 'Analyse the existing code, summarise requirements', me: 'Ask questions, set priorities and business constraints' },
      { name: 'Specify', agents: 'Draft specs and acceptance criteria', me: 'Write and validate the scope' },
      { name: 'Design', agents: 'Propose architecture options', me: 'Design the system, decide and document the choice' },
      { name: 'Build', agents: 'Implement on well-defined tasks', me: 'Design the structure, write the critical code, steer the agents' },
      { name: 'Validate', agents: 'Run tests, automated review', me: 'Review every change, write tests, go / no-go' },
      { name: 'Operate', agents: 'Monitor, summarise incidents', me: 'Prioritise and decide on fixes' },
    ],
  },
  fr: {
    label: 'DE LA SPÉCIFICATION À LA PRODUCTION',
    title: 'Ingénierie augmentée par l’IA, décisions humaines.',
    description: "Les agents participent à l'analyse, à la planification, à l'implémentation et à la validation. Les décisions d'architecture, les arbitrages techniques et la responsabilité du résultat restent humains. Je conçois et j'écris moi-même le code : les agents amplifient mon travail, ils ne le remplacent pas.",
    agentsLabel: 'Agents IA',
    meLabel: 'Moi',
    steps: [
      { name: 'Understand', agents: 'Analyse du code existant, synthèse des besoins', me: 'Questions, priorités, contraintes métier' },
      { name: 'Specify', agents: "Brouillon de spec et de critères d'acceptation", me: 'Rédaction et validation du périmètre' },
      { name: 'Design', agents: "Propositions d'options d'architecture", me: 'Je conçois le système, je tranche et je documente le choix' },
      { name: 'Build', agents: 'Implémentation sur des tâches bien définies', me: 'Je conçois la structure, j\'écris le code critique, je pilote les agents' },
      { name: 'Validate', agents: 'Tests, revue automatique', me: 'Relecture de chaque changement, écriture des tests, go / no-go' },
      { name: 'Operate', agents: "Surveillance, résumés d'incidents", me: 'Priorisation et décision des correctifs' },
    ],
  },
  es: {
    label: 'DE LA ESPECIFICACIÓN A PRODUCCIÓN',
    title: 'Ingeniería aumentada por IA, decisiones humanas.',
    description: 'Los agentes participan en el análisis, la planificación, la implementación y la validación. Las decisiones de arquitectura, los compromisos técnicos y la responsabilidad del resultado siguen siendo humanos. Diseño y escribo el código yo mismo: los agentes amplifican mi trabajo, no lo reemplazan.',
    agentsLabel: 'Agentes de IA',
    meLabel: 'Yo',
    steps: [
      { name: 'Understand', agents: 'Análisis del código existente, síntesis de requisitos', me: 'Preguntas, prioridades, restricciones de negocio' },
      { name: 'Specify', agents: 'Borrador de la especificación y de los criterios de aceptación', me: 'Redacto y valido el alcance' },
      { name: 'Design', agents: 'Propuesta de opciones de arquitectura', me: 'Diseño el sistema, decido y documento la elección' },
      { name: 'Build', agents: 'Implementación de tareas bien definidas', me: 'Diseño la estructura, escribo el código crítico, dirijo a los agentes' },
      { name: 'Validate', agents: 'Pruebas, revisión automática', me: 'Reviso cada cambio, escribo pruebas, go / no-go' },
      { name: 'Operate', agents: 'Monitoreo, resúmenes de incidentes', me: 'Priorización y decisión de las correcciones' },
    ],
  },
};

// Short presentation of the business / entrepreneurial background (home)
const backgroundTranslations = {
  en: {
    title: 'More than just code',
    paragraphs: [
      'Before becoming a full-stack developer, I founded and managed a restaurant, then coordinated e-commerce projects.',
      'This background gives me a practical understanding of business constraints, client communication, team collaboration and delivery pressure. Today, it helps me build solutions that are not only technically solid, but also useful, maintainable and aligned with real-world needs.',
    ],
  },
  fr: {
    title: 'Plus que du code',
    paragraphs: [
      'Avant de devenir développeur full-stack, j’ai fondé et géré un restaurant, puis coordonné des projets e-commerce.',
      'Ce parcours me donne une compréhension concrète des contraintes business, de la communication client, du travail en équipe et de la pression liée à la livraison. Aujourd’hui, cela m’aide à créer des solutions non seulement solides techniquement, mais aussi utiles, maintenables et alignées avec les besoins réels.',
    ],
  },
  es: {
    title: 'Más que solo código',
    paragraphs: [
      'Antes de convertirme en desarrollador full-stack, fundé y gestioné un restaurante, y después coordiné proyectos de e-commerce.',
      'Esta experiencia me da una comprensión práctica de las limitaciones del negocio, la comunicación con clientes, la colaboración en equipo y la presión de entrega. Hoy, me ayuda a crear soluciones que no solo son técnicamente sólidas, sino también útiles, mantenibles y alineadas con necesidades reales.',
    ],
  },
};

// Home skills section
const skillsSectionTranslations = {
  en: { title: 'Technical Skills', subtitle: 'Grouped by what I do with them, not by how many frameworks I know.', tools: 'Tools' },
  fr: { title: 'Compétences techniques', subtitle: 'Regroupées par usage, pas par nombre de frameworks.', tools: 'Outils' },
  es: { title: 'Competencias técnicas', subtitle: 'Agrupadas por uso, no por número de frameworks.', tools: 'Herramientas' },
};

// Home "Projects" strip
const projectsSectionTranslations = {
  en: { title: 'Selected projects', subtitle: 'Products I designed, built and run myself.', cta: 'All projects', visit: 'Visit' },
  fr: { title: 'Projets sélectionnés', subtitle: 'Des produits que j’ai conçus, construits et que j’exploite moi-même.', cta: 'Tous les projets', visit: 'Voir le site' },
  es: { title: 'Proyectos seleccionados', subtitle: 'Productos que diseñé, construí y opero yo mismo.', cta: 'Todos los proyectos', visit: 'Visitar' },
};

// Home "Open to opportunities" (not part of the PDF)
const openToTranslations = {
  en: {
    label: 'OPEN TO OPPORTUNITIES',
    title: 'Building systems that solve real problems.',
    text: 'I am looking for roles that combine technical design, software development, AI and end-to-end responsibility.',
    rolesLabel: 'Roles of interest',
    roles: ['Software Engineer', 'Product Engineer', 'Founding Engineer', 'Forward Deployed Engineer', 'Agentic Software Engineer', 'Cloud & DevOps Engineering'],
    cta: 'Get in touch',
  },
  fr: {
    label: 'OUVERT AUX OPPORTUNITÉS',
    title: 'Construire des systèmes qui résolvent de vrais problèmes.',
    text: "Je recherche des postes associant conception technique, développement logiciel, IA et responsabilité de bout en bout.",
    rolesLabel: 'Postes qui m’intéressent',
    roles: ['Software Engineer', 'Product Engineer', 'Founding Engineer', 'Forward Deployed Engineer', 'Agentic Software Engineer', 'Cloud & DevOps Engineering'],
    cta: 'Me contacter',
  },
  es: {
    label: 'ABIERTO A OPORTUNIDADES',
    title: 'Construir sistemas que resuelven problemas reales.',
    text: 'Busco puestos que combinen diseño técnico, desarrollo de software, IA y responsabilidad de principio a fin.',
    rolesLabel: 'Puestos de interés',
    roles: ['Software Engineer', 'Product Engineer', 'Founding Engineer', 'Forward Deployed Engineer', 'Agentic Software Engineer', 'Cloud & DevOps Engineering'],
    cta: 'Contactar',
  },
};

type Lang = 'en' | 'fr' | 'es';
const L = (lang: string): Lang => (lang === 'fr' || lang === 'es' ? lang : 'en');

export function getPersonalInfo(lang: string = 'en'): PersonalInfo {
  const l = L(lang);
  const hero = heroContentTranslations[l];
  return {
    name: 'Alban',
    title: JOB_TITLE,
    subtitle: SUBTITLE,
    email: contactInfo.email,
    linkedin: contactInfo.linkedin,
    github: contactInfo.github,
    website: contactInfo.website,
    location: contactInfo.location,
    tagline: TAGLINES[l],
    bio: hero.intro.join(' '),
    languages: personalInfoTranslations[l].languages,
    certifications: getCertifications(lang).map(c => ({ label: c.label, url: c.url })),
  };
}

export function getHeroContent(lang: string = 'en') {
  return heroContentTranslations[L(lang)];
}

export function getHeroStack(lang: string = 'en') {
  return heroStackTranslations[L(lang)];
}

export function getBackgroundContent(lang: string = 'en') {
  return backgroundTranslations[L(lang)];
}

export function getDomains(lang: string = 'en') {
  return domainsTranslations[L(lang)];
}

export function getMethodContent(lang: string = 'en') {
  return methodTranslations[L(lang)];
}

export function getSkillsSectionContent(lang: string = 'en') {
  return skillsSectionTranslations[L(lang)];
}

export function getProjectsSectionContent(lang: string = 'en') {
  return projectsSectionTranslations[L(lang)];
}

export function getOpenToContent(lang: string = 'en') {
  return openToTranslations[L(lang)];
}

export function getJourneyContent(lang: string = 'en') {
  return journeyTranslations[lang as keyof typeof journeyTranslations] || journeyTranslations.en;
}

export function getContactInfo() {
  return contactInfo;
}

// Keep backward compat exports
export const personalInfo = getPersonalInfo('en');
export const education: Education[] = [];

export const projects: Project[] = [];
export const blogPosts: BlogPost[] = [];

export const testimonialsData: Record<string, Testimonial[]> = {
  en: [],
  fr: [],
  es: []
};

export function getTestimonials(lang: string): Testimonial[] {
  return testimonialsData[lang] || testimonialsData['en'] || [];
}
