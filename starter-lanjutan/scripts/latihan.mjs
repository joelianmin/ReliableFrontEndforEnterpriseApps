#!/usr/bin/env node
// Pemakaian: npm run latihan -- 13 [--watch]
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, changedTests, findExercise, run } from './_util.mjs';

const args = process.argv.slice(2);
const nn = args.find(a => /^\d{1,2}$/.test(a));
const watch = args.includes('--watch');
const quiet = args.includes('--quiet');
const dirIdx = args.indexOf('--dir');
const dir = dirIdx >= 0 ? args[dirIdx + 1] : 'latihan';

if (!nn) {
  console.error('Pemakaian: npm run latihan -- <nomor> [--watch]   contoh: npm run latihan -- 13');
  process.exit(2);
}
const name = findExercise(dir, nn);
if (!name) {
  console.error(`Latihan ${nn} tidak ditemukan di ${dir}/`);
  process.exit(2);
}
const folder = path.join(dir, name);
const env = { LATIHAN_DIR: dir, TZ: 'UTC' };
const log = (...m) => { if (!quiet) console.log(...m); };
const problems = [];

// 0) File test adalah kriteria selesai: tidak boleh diubah
const tampered = changedTests(dir, name);
if (tampered.length) {
  problems.push(`File test diubah: ${tampered.join(', ')}. Kembalikan ke versi asli (git checkout -- <file>).`);
}

// 1) Pemeriksaan tipe (hanya latihan yang punya tsconfig.json sendiri)
if (fs.existsSync(path.join(ROOT, folder, 'tsconfig.json'))) {
  log(`\n▶ Memeriksa tipe (tsc) untuk ${name}…`);
  if (!run('tsc', ['-p', path.join(folder, 'tsconfig.json')], { quiet }).ok) problems.push('Masih ada error TypeScript (tsc)');
}

// 2) Test
if (watch) {
  run('vitest', ['--dir', folder], { env });
  process.exit(0);
}
log(`\n▶ Menjalankan test ${name}…`);
if (!run('vitest', ['run', '--dir', folder], { env, quiet }).ok) problems.push('Masih ada test yang gagal');

if (problems.length === 0) {
  log(`\n✅ Latihan ${name.slice(0, 2)} LULUS. Jangan lupa isi REFLEKSI.md (termasuk Cek mandiri, tanpa AI).`);
  if (['15-', '17-'].some(p => name.startsWith(p))) log('   Simpan juga bukti di folder bukti/ (lihat README latihan).');
  process.exit(0);
}
log(`\n❌ Latihan ${name.slice(0, 2)} BELUM LULUS:`);
for (const p of problems) log(`   - ${p}`);
process.exit(1);
