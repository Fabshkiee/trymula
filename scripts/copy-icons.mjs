import fs from 'node:fs';
import path from 'node:path';

const names = ['slack', 'gmail', 'googlechrome', 'googledrive', 'safari', 'notion', 'whatsapp', 'line'];
const out = ['// Copied from simple-icons at build time. No runtime import or CDN.', 'export const iconPaths: Record<string, string> = {'];
for (const name of names) {
  const svg = fs.readFileSync(path.join(process.cwd(), 'node_modules/simple-icons/icons', `${name}.svg`), 'utf8');
  const m = svg.match(/<path[^>]*\bd="([^"]+)"/);
  if (!m) throw new Error(`no path in ${name}.svg`);
  out.push(`  '${name}': '${m[1]}',`);
}
out.push('};');
fs.writeFileSync(path.join(process.cwd(), 'src/icons.ts'), out.join('\n') + '\n');
console.log(`copied ${names.length} icons`);
