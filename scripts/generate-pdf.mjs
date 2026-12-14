// Generates the ATS-friendly PDF resumes from the built print pages, then verifies the extracted text.
// Usage: node scripts/generate-pdf.mjs   (run after `astro build`; wired into `npm run build`)
// Output: dist/cv/alban-cv-{fr,en,es}.pdf
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { verifyPdf } from './verify-pdf.mjs';

const LANGS = ['fr', 'en', 'es'];
const dist = resolve('dist');
const outDir = resolve(dist, 'cv');
const inCI = Boolean(process.env.CI);

function findChrome() {
  const candidates = [process.env.CHROME_BIN, 'google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].filter(Boolean);
  for (const bin of candidates) {
    const probe = spawnSync(bin, ['--version'], { stdio: 'ignore' });
    if (probe.status === 0) return bin;
  }
  return null;
}

function skipOrFail(message) {
  if (inCI) {
    console.error(`✗ ${message}`);
    process.exit(1);
  }
  console.warn(`⚠ ${message} — PDF generation skipped (set CHROME_BIN, or run in CI).`);
  process.exit(0);
}

if (!existsSync(resolve(dist, 'fr', 'resume-print', 'index.html'))) {
  skipOrFail('dist/ has no print pages: run `astro build` first');
}

const chrome = findChrome();
if (!chrome) skipOrFail('No Chrome/Chromium found');

mkdirSync(outDir, { recursive: true });

let failed = false;
for (const lang of LANGS) {
  const input = pathToFileURL(resolve(dist, lang, 'resume-print', 'index.html')).href;
  const output = resolve(outDir, `alban-cv-${lang}.pdf`);
  execFileSync(chrome, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--print-to-pdf=${output}`,
    input,
  ], { stdio: 'ignore' });

  const kb = Math.round(statSync(output).size / 1024);
  const { ok, problems, pages } = verifyPdf(output, lang);
  console.log(`${ok ? '✓' : '✗'} ${lang}: ${output.replace(process.cwd() + '/', '')} (${kb} KB, ${pages} page${pages > 1 ? 's' : ''})`);
  for (const problem of problems) console.error(`    - ${problem}`);
  if (!ok) failed = true;
}

if (failed) {
  console.error('✗ PDF verification failed');
  process.exit(1);
}
