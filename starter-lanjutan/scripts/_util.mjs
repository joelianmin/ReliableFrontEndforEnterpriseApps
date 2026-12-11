import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Jalankan tool lewat Node langsung (tanpa shell): aman untuk path berspasi dan di Windows.
const ENTRY = {
  vitest: path.join(ROOT, 'node_modules', 'vitest', 'vitest.mjs'),
  tsc: path.join(ROOT, 'node_modules', 'typescript', 'bin', 'tsc'),
  eslint: path.join(ROOT, 'node_modules', 'eslint', 'bin', 'eslint.js'),
  next: path.join(ROOT, 'node_modules', 'next', 'dist', 'bin', 'next'),
};

export function run(cmd, args, { env = {}, quiet = false } = {}) {
  const fullArgs = cmd === 'node' ? args : [ENTRY[cmd], ...args];
  const res = spawnSync(process.execPath, fullArgs, {
    cwd: ROOT,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1', ...env },
    stdio: quiet ? 'pipe' : 'inherit',
    encoding: 'utf8',
  });
  return { ok: res.status === 0, output: `${res.stdout ?? ''}${res.stderr ?? ''}` };
}

export function listExercises(dir) {
  const abs = path.isAbsolute(dir) ? dir : path.join(ROOT, dir);
  return fs
    .readdirSync(abs, { withFileTypes: true })
    .filter(d => d.isDirectory() && /^\d\d-/.test(d.name))
    .map(d => d.name)
    .sort();
}

export function findExercise(dir, nn) {
  const id = String(nn).padStart(2, '0');
  return listExercises(dir).find(name => name.startsWith(`${id}-`));
}

// ---- Penjaga file test: test adalah kriteria selesai, jadi tidak boleh diubah ----
export const LOCK_FILE = path.join(ROOT, 'scripts', 'test-lock.json');
export const STARTER_LOCK_FILE = path.join(ROOT, 'scripts', 'starter-lock.json');
const isTest = rel => /\.test\.(ts|tsx)$/.test(rel);

function walk(dir, base = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(d => {
    const full = path.join(dir, d.name);
    return d.isDirectory() ? walk(full, base) : [path.relative(base, full).split(path.sep).join('/')];
  });
}

const sha = file => crypto.createHash('sha256').update(fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')).digest('hex');

/** Sidik jari SEMUA file di folder (absolut), untuk mendeteksi file yang diubah mahasiswa. */
export function hashAllIn(abs) {
  return Object.fromEntries(walk(abs).sort().map(rel => [rel, sha(path.join(abs, rel))]));
}
export const hashAll = latihanDir => hashAllIn(path.join(ROOT, latihanDir));

/** Sidik jari file test di folder (absolut). */
export function hashTestsIn(abs) {
  return Object.fromEntries(walk(abs).filter(isTest).sort().map(rel => [rel, sha(path.join(abs, rel))]));
}
export const hashTests = latihanDir => hashTestsIn(path.join(ROOT, latihanDir));

/** File test milik latihan `name` yang berbeda dari sidik jari `lock`. */
export function changedTestsIn(abs, lock, name) {
  return Object.entries(lock)
    .filter(([rel]) => rel.startsWith(`${name}/`))
    .filter(([rel, hash]) => !fs.existsSync(path.join(abs, rel)) || sha(path.join(abs, rel)) !== hash)
    .map(([rel]) => rel);
}

export function changedTests(latihanDir, name) {
  if (!fs.existsSync(LOCK_FILE)) return [];
  return changedTestsIn(path.join(ROOT, latihanDir), JSON.parse(fs.readFileSync(LOCK_FILE, 'utf8')), name);
}
