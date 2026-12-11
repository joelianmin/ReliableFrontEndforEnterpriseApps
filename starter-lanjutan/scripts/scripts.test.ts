// @vitest-environment node
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { cekBukti15, cekBukti17 } from './bukti.mjs';
import { changedTestsIn, hashTestsIn, run } from './_util.mjs';

const ROOT = path.resolve(__dirname, '..');
const tmp = (name: string) => fs.mkdtempSync(path.join(os.tmpdir(), name));

function har(entries: { url: string; status: number; headers: Record<string, string> }[]) {
  return JSON.stringify({
    log: {
      entries: entries.map(e => ({
        request: { url: e.url, method: 'GET' },
        response: { status: e.status, headers: Object.entries(e.headers).map(([name, value]) => ({ name, value })) },
      })),
    },
  });
}
const DOC = { url: 'http://localhost:3000/latihan/15', status: 200, headers: { 'Cache-Control': 'no-cache, must-revalidate' } };
const API304 = { url: 'http://localhost:3000/api/claims/c-1', status: 304, headers: { ETag: '"c-1-7"' } };

function lhr(url: string, fetchTime: string, lcp: number, cls: number) {
  return JSON.stringify({
    finalDisplayedUrl: url,
    fetchTime,
    audits: {
      'largest-contentful-paint': { numericValue: lcp },
      'cumulative-layout-shift': { numericValue: cls },
    },
  });
}
const L17 = 'http://localhost:3000/latihan/17';

describe('runner', () => {
  it('latihan dengan nomor yang tidak ada keluar dengan kode 2', () => {
    const res = spawnSync(process.execPath, ['scripts/latihan.mjs', '99'], { cwd: ROOT, encoding: 'utf8' });
    expect(res.status).toBe(2);
    expect(res.stderr).toContain('tidak ditemukan');
  });

  it('run() menjalankan skrip di path yang mengandung spasi', () => {
    const dir = tmp('folder dengan spasi ');
    const file = path.join(dir, 'ok skrip.mjs');
    fs.writeFileSync(file, 'process.exit(0)');
    expect(run('node', [file], { quiet: true }).ok).toBe(true);
  });

  it('file test yang diubah terdeteksi', () => {
    const dir = tmp('lock-');
    fs.mkdirSync(path.join(dir, '13-contoh'));
    const f = path.join(dir, '13-contoh', 'a.test.ts');
    fs.writeFileSync(f, 'expect(1).toBe(1)\n');
    const lock = hashTestsIn(dir);
    expect(changedTestsIn(dir, lock, '13-contoh')).toEqual([]);
    fs.writeFileSync(f, 'expect(1).toBe(2)\n');
    expect(changedTestsIn(dir, lock, '13-contoh')).toEqual(['13-contoh/a.test.ts']);
  });
});

describe('bukti latihan 15 (HAR)', () => {
  it('folder tanpa HAR → tidak ada', () => {
    expect(cekBukti15(tmp('b15-')).status).toBe('tidak ada');
  });
  it('dokumen no-cache dan API 304 dari localhost → valid', () => {
    const dir = tmp('b15-');
    fs.writeFileSync(path.join(dir, '15.har'), har([DOC, API304]));
    expect(cekBukti15(dir)).toMatchObject({ status: 'valid' });
  });
  it('HAR dari situs lain → tidak valid', () => {
    const dir = tmp('b15-');
    fs.writeFileSync(path.join(dir, '15.har'), har([{ ...DOC, url: 'https://example.com/latihan/15' }, { ...API304, url: 'https://example.com/api/claims/c-1' }]));
    expect(cekBukti15(dir).status).toBe('tidak valid');
  });
  it('tanpa respons 304 → tidak valid', () => {
    const dir = tmp('b15-');
    fs.writeFileSync(path.join(dir, '15.har'), har([DOC, { ...API304, status: 200 }]));
    expect(cekBukti15(dir).status).toBe('tidak valid');
  });
  it('dokumen masih di-cache setahun → tidak valid', () => {
    const dir = tmp('b15-');
    fs.writeFileSync(path.join(dir, '15.har'), har([{ ...DOC, headers: { 'cache-control': 'public, max-age=31536000' } }, API304]));
    expect(cekBukti15(dir).status).toBe('tidak valid');
  });
  it('file bukan JSON → tidak valid', () => {
    const dir = tmp('b15-');
    fs.writeFileSync(path.join(dir, '15.har'), 'bukan json');
    expect(cekBukti15(dir).status).toBe('tidak valid');
  });
});

describe('bukti latihan 17 (Lighthouse)', () => {
  const tulis = (sebelum: string, sesudah: string) => {
    const dir = tmp('b17-');
    fs.writeFileSync(path.join(dir, '17-sebelum.json'), sebelum);
    fs.writeFileSync(path.join(dir, '17-sesudah.json'), sesudah);
    return dir;
  };
  it('tanpa file → tidak ada', () => {
    expect(cekBukti17(tmp('b17-')).status).toBe('tidak ada');
  });
  it('sesudah lebih baru dan LCP serta CLS membaik → valid', () => {
    const dir = tulis(lhr(L17, '2026-12-11T10:00:00Z', 4200, 0.31), lhr(L17, '2026-12-11T11:00:00Z', 1800, 0.02));
    expect(cekBukti17(dir)).toMatchObject({ status: 'valid' });
  });
  it('URL bukan localhost → tidak valid', () => {
    const dir = tulis(lhr('https://example.com/', '2026-12-11T10:00:00Z', 4200, 0.31), lhr('https://example.com/', '2026-12-11T11:00:00Z', 1800, 0.02));
    expect(cekBukti17(dir).status).toBe('tidak valid');
  });
  it('dua file identik → tidak valid', () => {
    const same = lhr(L17, '2026-12-11T10:00:00Z', 4200, 0.31);
    expect(cekBukti17(tulis(same, same)).status).toBe('tidak valid');
  });
  it('sesudah tidak membaik → tidak valid', () => {
    const dir = tulis(lhr(L17, '2026-12-11T10:00:00Z', 1800, 0.02), lhr(L17, '2026-12-11T11:00:00Z', 4200, 0.31));
    expect(cekBukti17(dir).status).toBe('tidak valid');
  });
  it('LCP naik karena fluktuasi Lighthouse tetapi CLS membaik → valid (LCP hanya dilaporkan)', () => {
    const dir = tulis(lhr(L17, '2026-12-11T10:00:00Z', 3780, 0.063), lhr(L17, '2026-12-11T11:00:00Z', 4156, 0.006));
    expect(cekBukti17(dir).status).toBe('valid');
  });
  it('CLS tidak membaik walau LCP membaik → tidak valid', () => {
    const dir = tulis(lhr(L17, '2026-12-11T10:00:00Z', 4200, 0.31), lhr(L17, '2026-12-11T11:00:00Z', 1800, 0.31));
    expect(cekBukti17(dir).status).toBe('tidak valid');
  });
  it('sesudah lebih lama dari sebelum → tidak valid', () => {
    const dir = tulis(lhr(L17, '2026-12-11T11:00:00Z', 4200, 0.31), lhr(L17, '2026-12-11T10:00:00Z', 1800, 0.02));
    expect(cekBukti17(dir).status).toBe('tidak valid');
  });
});
