#!/usr/bin/env node
// Rekap status semua latihan: npm run cek
import path from 'node:path';
import { cekBukti15, cekBukti17 } from './bukti.mjs';
import { ROOT, listExercises, run } from './_util.mjs';

console.log('Memeriksa semua latihan (bisa 1–2 menit)…\n');
const rows = listExercises('latihan').map(name => {
  const ok = run('node', ['scripts/latihan.mjs', name.slice(0, 2), '--quiet']).ok;
  process.stdout.write(ok ? '✅' : '·');
  return { nn: name.slice(0, 2), name: name.slice(3), ok };
});
console.log('\n');
const bukti = { '15': cekBukti15, '17': cekBukti17 };
for (const r of rows) {
  const b = bukti[r.nn]?.(path.join(ROOT, 'bukti'));
  console.log(`${r.ok ? '✅' : '❌'}  ${r.nn}  ${r.name}${b ? `   bukti: ${b.status} (${b.alasan})` : ''}`);
}
console.log(`\n${rows.filter(r => r.ok).length}/${rows.length} latihan lulus.`);
