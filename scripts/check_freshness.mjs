// No se permiten textos que vencen solos: el build falla si aparece alguna de las expresiones listadas
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = ['src/i18n/es.ts', 'src/i18n/en.ts', 'src/data/projects.ts'];
const banned = ['actualizado', 'updated:', 'hoy construyo', 'empiezo', 'este año', 'el año que viene', 'el próximo año', 'currently building', 'starting in', 'will start', 'this year', 'next year'];
const hits = [];
for (const f of files) {
  readFileSync(join(root, f), 'utf8').split('\n').forEach((line, i) => {
    const low = line.toLowerCase();
    for (const b of banned) if (low.includes(b)) hits.push(`${f}:${i + 1}: «${b}»`);
  });
}
if (hits.length) {
  console.error('check_freshness: textos que vencen solos:\n' + hits.join('\n'));
  process.exit(1);
}
console.log(`check_freshness: OK (${files.length} archivos, ${banned.length} expresiones)`);
