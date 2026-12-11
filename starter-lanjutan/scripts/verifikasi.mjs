#!/usr/bin/env node
// Untuk pengajar (npm run verifikasi [-- 13 17]): setiap latihan harus GAGAL di starter dan LULUS dengan solusi.
// Solusi ada di repo private (folder lanjutan/), default ../starter-latihan/solusi/lanjutan; ubah lewat SOLUSI_DIR.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, listExercises, run } from './_util.mjs';

const SOL = path.resolve(ROOT, process.env.SOLUSI_DIR ?? '../starter-latihan/solusi/lanjutan');
if (!fs.existsSync(SOL)) {
  console.error(`Folder solusi tidak ditemukan: ${SOL}\nClone repo solusi (khusus pengajar) ke starter-latihan/solusi, atau set SOLUSI_DIR.`);
  process.exit(2);
}
const VER = path.join(ROOT, '.verifikasi');
fs.rmSync(VER, { recursive: true, force: true });
fs.mkdirSync(VER);
fs.cpSync(path.join(ROOT, 'latihan'), path.join(VER, 'latihan'), { recursive: true });
for (const name of listExercises(SOL)) {
  fs.cpSync(path.join(SOL, name), path.join(VER, 'latihan', name), { recursive: true }); // timpa dengan solusi
}

const only = process.argv.slice(2).map(a => a.padStart(2, '0'));
const errors = [];
for (const name of listExercises('latihan').filter(n => only.length === 0 || only.includes(n.slice(0, 2)))) {
  const nn = name.slice(0, 2);
  const starter = run('node', ['scripts/latihan.mjs', nn, '--quiet']);
  const solved = run('node', ['scripts/latihan.mjs', nn, '--quiet', '--dir', '.verifikasi/latihan']);
  console.log(`${nn} ${name.slice(3).padEnd(24)} starter: ${starter.ok ? 'LULUS ⚠️' : 'gagal ✓'}   solusi: ${solved.ok ? 'lulus ✓' : 'GAGAL ⚠️'}`);
  if (starter.ok) errors.push(`${name}: starter sudah lulus (test tidak membuktikan bug)`);
  if (!solved.ok) {
    errors.push(`${name}: solusi tidak lulus`);
    const detail = run('node', ['scripts/latihan.mjs', nn, '--dir', '.verifikasi/latihan'], { quiet: true });
    console.log(detail.output.split('\n').slice(-40).join('\n'));
  }
}
if (errors.length) {
  console.log('\nMasalah:\n' + errors.map(e => ` - ${e}`).join('\n'));
  process.exit(1);
}
console.log('\nSemua latihan terverifikasi.');
