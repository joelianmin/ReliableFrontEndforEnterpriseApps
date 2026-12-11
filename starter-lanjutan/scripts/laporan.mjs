#!/usr/bin/env node
// Membuat satu file laporan untuk dikumpulkan: npm run laporan -- "Nama NIM"
import fs from 'node:fs';
import path from 'node:path';
import { cekBukti15, cekBukti17 } from './bukti.mjs';
import { ROOT, STARTER_LOCK_FILE, hashAll, listExercises, run } from './_util.mjs';

const identitas = process.argv.slice(2).join(' ').trim();
if (!identitas) {
  console.error('Pemakaian: npm run laporan -- "Nama NIM"   contoh: npm run laporan -- "Budi Santoso 2201234567"');
  process.exit(2);
}

console.log('Memeriksa semua latihan (bisa 1–2 menit)…');
const BUKTI = { '15': cekBukti15, '17': cekBukti17 };
const IKON = { valid: '✅ valid', 'tidak ada': '⚠️ tidak ada', 'tidak valid': '❌ tidak valid' };
const rows = listExercises('latihan').map(name => {
  const nn = name.slice(0, 2);
  const ok = run('node', ['scripts/latihan.mjs', nn, '--quiet']).ok;
  process.stdout.write(ok ? '✅' : '·');
  return { name, nn, ok, bukti: BUKTI[nn]?.(path.join(ROOT, 'bukti')) };
});
console.log();

// File yang berbeda dari versi starter (diubah atau ditambah mahasiswa)
const starter = fs.existsSync(STARTER_LOCK_FILE) ? JSON.parse(fs.readFileSync(STARTER_LOCK_FILE, 'utf8')) : {};
const now = hashAll('latihan');
const changed = Object.keys(now).filter(rel => starter[rel] !== now[rel]);

const lang = rel => ({ ts: 'ts', tsx: 'tsx', css: 'css', json: 'json', md: 'md' })[rel.split('.').pop() ?? ''] ?? '';
const refleksiPath = path.join(ROOT, 'REFLEKSI.md');
const refleksi = fs.existsSync(refleksiPath)
  ? fs.readFileSync(refleksiPath, 'utf8').replace(/^# .*\n/, '').replace(/^## /gm, '### ')
  : '(REFLEKSI.md tidak ditemukan)';
const done = rows.filter(r => r.ok).length;

const out = [
  `# Laporan Latihan Lanjutan — ${identitas}`,
  '',
  `Dibuat: ${new Date().toLocaleString('id-ID')} · Node ${process.version} · **${done}/${rows.length} latihan lulus**`,
  '',
  '## Status',
  '',
  '| # | Latihan | Status | Bukti |',
  '|---|---|---|---|',
  ...rows.map(r => `| ${r.nn} | ${r.name.slice(3)} | ${r.ok ? '✅ lulus' : '❌ belum'} | ${r.bukti ? `${IKON[r.bukti.status]}: ${r.bukti.alasan}` : '–'} |`),
  '',
  '## Refleksi',
  refleksi.trim(),
  '',
  `## File yang diubah (${changed.length})`,
  '',
  ...(changed.length === 0
    ? ['Belum ada file yang diubah.']
    : changed.flatMap(rel => ['', `### latihan/${rel}`, '', '```' + lang(rel), fs.readFileSync(path.join(ROOT, 'latihan', rel), 'utf8').trimEnd(), '```'])),
  '',
].join('\n');

const slug = identitas.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
const file = `LAPORAN-LANJUTAN-${slug}.md`;
fs.writeFileSync(path.join(ROOT, file), out);
console.log(`\n${done}/${rows.length} latihan lulus. Laporan tersimpan di starter-lanjutan/${file}.`);
console.log('Kumpulkan: git add -A && git commit -m "Laporan latihan lanjutan" && git push');
