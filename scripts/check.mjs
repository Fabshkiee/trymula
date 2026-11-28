import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const violations = [];
const allowDeps = new Set([
  'react', 'react-dom', 'motion', 'vite', 'typescript',
  '@types/react', '@types/react-dom', 'simple-icons', 'playwright',
  'pulsoicon-react', 'pulsoicon-core'
]);
const allowCaps = new Set(['Cmd', 'Esc', 'Enter', 'SF', 'Pro', 'UI', 'OK', 'FIX', 'ID', 'URL', 'CSS', 'JS', 'AM', 'PM', 'AI']);
// Proper nouns may be capitalised inside a sentence-case label.
const allowNouns = new Set(['Mula', 'Home', 'Finder', 'Mac', 'Slack', 'Gmail', 'Chrome', 'Safari', 'Notion', 'Zoom', 'Google', 'Drive', 'Traffic', 'Downloads', 'Desktop', 'Documents', 'Trash', 'Declutter', 'Cleanup']);

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'previews', 'dist'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(ts|tsx|css|html|json|md|mjs)$/.test(e.name)) out.push(p);
  }
  return out;
}
const files = walk(root);
const rel = p => path.relative(root, p);

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
for (const group of ['dependencies', 'devDependencies']) {
  for (const dep of Object.keys(pkg[group] || {})) {
    if (!allowDeps.has(dep)) violations.push(`dependency not on stack: ${dep}`);
  }
}

for (const file of files) {
  const r = rel(file);
  const text = fs.readFileSync(file, 'utf8');
  const bannedName = 'Byte' + '-On';
  if (text.includes(bannedName)) violations.push(`${r}: banned product name`);
  if (/#[0-9a-fA-F]{3,8}\b/.test(text) && r !== 'src/tokens.css') violations.push(`${r}: hex outside tokens.css`);
  if (/\b(box-shadow|backdrop-filter)\s*:/.test(text) && r !== 'src/material.css') violations.push(`${r}: shadow/blur outside material.css`);
  const families = text.match(/font-family\s*:\s*([^;]+);/g) || [];
  for (const f of families) {
    if (!/var\(--font-|(-?)apple-system/.test(f)) violations.push(`${r}: unnamed font-family -> ${f.trim()}`);
  }
  if (r.endsWith('.tsx')) {
    const jsxTexts = text.match(/>\s*([A-Za-z][A-Za-z\s]+?)\s*</g) || [];
    for (const raw of jsxTexts) {
      const s = raw.replace(/^[>\s]+|[<\s]+$/g, '').trim();
      const words = s.split(/\s+/).filter(Boolean);
      if (words.length < 2) continue;
      const words_ = words.filter(w => !allowNouns.has(w));
      if (words_.length >= 2 && words_.every(w => /^[A-Z][a-z]+$/.test(w)) && !words.every(w => allowCaps.has(w))) {
        violations.push(`${r}: Title Case label "${s}"`);
      }
      if (words.some(w => /^[A-Z]{2,}$/.test(w) && !allowCaps.has(w))) {
        violations.push(`${r}: ALL CAPS label "${s}"`);
      }
    }
  }
}

const sourceText = files.filter(f => f.endsWith('.tsx') || f.endsWith('.ts')).map(f => fs.readFileSync(f, 'utf8')).join('\n');
const iconImport = /import\s*\{([^}]+)\}\s*from\s*['"]pulsoicon-react['"]/g;
const pulsoNames = new Set();
let im;
while ((im = iconImport.exec(sourceText))) {
  for (const part of im[1].split(',')) {
    const n = part.trim().split(/\s+as\s+/)[0];
    if (n) pulsoNames.add(n);
  }
}
if (pulsoNames.size > 24) violations.push(`pulsoicon imports exceed 24: ${pulsoNames.size}`);

if (violations.length) {
  console.error('check failed:');
  for (const v of violations) console.error(' - ' + v);
  process.exit(1);
}
console.log('check passed');
