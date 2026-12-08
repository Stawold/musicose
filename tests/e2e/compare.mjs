// Compare deux dossiers de captures (voir visual.mjs) et signale toute différence d'apparence.
// Usage : node tests/e2e/compare.mjs dossierAvant dossierApres [dossierDiff] [seuil]
//   seuil = part maximale de pixels différents par image (défaut 0,0001 = 0,01 %)
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const [dirA, dirB, dirDiff, maxArg] = process.argv.slice(2);
if (!dirA || !dirB) { console.error('Usage : node tests/e2e/compare.mjs avant apres [dossierDiff] [seuil]'); process.exit(2); }
const maxRatio = Number(maxArg ?? 0.0001);   // 0,01 % : absorbe les temps de réponse affichés (podium des plus rapides)
if (dirDiff) fs.mkdirSync(dirDiff, { recursive: true });

const names = fs.readdirSync(dirA).filter(f => f.endsWith('.png')).sort();
let bad = 0;
for (const f of names) {
  const pb = path.join(dirB, f);
  if (!fs.existsSync(pb)) { console.log(`  ✗ ${f} : absente de ${dirB}`); bad++; continue; }
  const a = PNG.sync.read(fs.readFileSync(path.join(dirA, f)));
  const b = PNG.sync.read(fs.readFileSync(pb));
  if (a.width !== b.width || a.height !== b.height) { console.log(`  ✗ ${f} : tailles différentes (${a.width}×${a.height} / ${b.width}×${b.height})`); bad++; continue; }
  const diff = new PNG({ width: a.width, height: a.height });
  const n = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0 });
  const ratio = n / (a.width * a.height);
  const ok = ratio <= maxRatio;
  if (!ok) { bad++; if (dirDiff) fs.writeFileSync(path.join(dirDiff, f), PNG.sync.write(diff)); }
  console.log(`  ${ok ? '✓' : '✗'} ${f}${n ? `  (${n} px différents, ${(ratio * 100).toFixed(3)} %)` : ''}`);
}
const extra = fs.readdirSync(dirB).filter(f => f.endsWith('.png') && !names.includes(f));
extra.forEach(f => console.log(`  · ${f} : nouvelle capture (absente de ${dirA})`));
console.log(`\n${names.length - bad}/${names.length} captures identiques`);
process.exit(bad ? 1 : 0);
