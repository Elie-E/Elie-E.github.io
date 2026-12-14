// Checks the text extracted from a generated PDF the way an ATS would read it.
// Runs `pdftotext` twice (reading order and -layout) and verifies content, order and contact details.
import { execFileSync, spawnSync } from 'node:child_process';

const SECTION_TITLES = {
  fr: ['Résumé professionnel', 'Compétences techniques', 'Expérience professionnelle', 'Parcours antérieur', 'Projets', 'Formation', 'Certifications', 'Langues'],
  en: ['Professional Summary', 'Technical Skills', 'Professional Experience', 'Earlier Career', 'Projects', 'Education', 'Certifications', 'Languages'],
  es: ['Resumen profesional', 'Competencias técnicas', 'Experiencia profesional', 'Trayectoria anterior', 'Proyectos', 'Formación', 'Certificaciones', 'Idiomas'],
};

const REQUIRED = [
  'Full-Stack Software Engineer',
  'Architecture · Cloud · AI Engineering',
  'linkedin.com/in/alban-augier-a64297108',
  'github.com/Elie-E',
  'Advercity',
  'Nateev',
  'Spec-Driven Development',
  'AWS Certified Solutions Architect',
  'AWS Certified CloudOps Engineer',
  'Voyalib',
  'ImgNote',
];

function extract(pdfPath, layout) {
  const args = layout ? ['-layout', pdfPath, '-'] : [pdfPath, '-'];
  return execFileSync('pdftotext', args, { encoding: 'utf8' });
}

export function verifyPdf(pdfPath, lang) {
  const problems = [];
  if (spawnSync('pdftotext', ['-v'], { stdio: 'ignore' }).error) {
    if (process.env.CI) return { ok: false, problems: ['pdftotext not installed (apt install poppler-utils)'], pages: 0 };
    return { ok: true, problems: [], pages: 0 };
  }

  const reading = extract(pdfPath, false);
  const layout = extract(pdfPath, true);
  const pages = (reading.match(/\f/g) ?? []).length || 1;

  if (reading.trim().length < 500) problems.push('almost no selectable text (image-only PDF?)');
  if (pages > 2) problems.push(`${pages} pages (2 max)`);

  // Content present in both extraction modes
  for (const needle of REQUIRED) {
    for (const [mode, text] of [['reading order', reading], ['layout', layout]]) {
      if (!text.replace(/\s+/g, ' ').includes(needle)) problems.push(`missing "${needle}" (${mode})`);
    }
  }

  // Standard section titles, in order
  let cursor = 0;
  for (const title of SECTION_TITLES[lang]) {
    const idx = reading.toUpperCase().indexOf(title.toUpperCase(), cursor);
    if (idx === -1) {
      problems.push(`section "${title}" missing or out of order`);
    } else {
      cursor = idx;
    }
  }

  // Contact details must be real text, not only icons
  if (!/https?:\/\/|linkedin\.com|github\.com/i.test(reading)) problems.push('no readable URL in the header');

  return { ok: problems.length === 0, problems, pages };
}
