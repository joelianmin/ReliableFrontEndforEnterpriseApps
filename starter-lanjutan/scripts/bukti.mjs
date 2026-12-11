// Pemeriksa bukti artefak (latihan 15 dan 17). Bukti tidak menentukan ✅ latihan; hasilnya tampil di laporan.
import fs from 'node:fs';
import path from 'node:path';

const isLocal = url => {
  try {
    const { hostname, protocol } = new URL(url);
    return protocol === 'http:' && (hostname === 'localhost' || hostname === '127.0.0.1');
  } catch {
    return false;
  }
};
const hasil = (status, alasan) => ({ status, alasan });

function bacaJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return undefined;
  }
}

/** Latihan 15: bukti/15.har berisi dokumen /latihan/15 ber-header no-cache dan respons API 304, semuanya dari localhost. */
export function cekBukti15(dir) {
  const file = path.join(dir, '15.har');
  if (!fs.existsSync(file)) return hasil('tidak ada', 'bukti/15.har belum ada');
  const data = bacaJson(file);
  const entries = data?.log?.entries;
  if (!Array.isArray(entries)) return hasil('tidak valid', 'bukan file HAR');
  const header = (e, name) =>
    (e.response?.headers ?? []).find(h => String(h.name).toLowerCase() === name)?.value ?? '';
  const url = e => String(e.request?.url ?? '');
  const lokal = entries.filter(e => isLocal(url(e)));
  if (lokal.length === 0) return hasil('tidak valid', 'tidak ada request ke localhost');
  const doc = lokal.find(e => new URL(url(e)).pathname === '/latihan/15' && e.response?.status === 200);
  if (!doc) return hasil('tidak valid', 'tidak ada respons dokumen /latihan/15');
  if (!/no-cache/i.test(header(doc, 'cache-control'))) return hasil('tidak valid', 'dokumen /latihan/15 belum memakai Cache-Control no-cache');
  const api304 = lokal.find(e => new URL(url(e)).pathname.startsWith('/api/claims/') && e.response?.status === 304);
  if (!api304) return hasil('tidak valid', 'belum ada respons 304 dari /api/claims/…');
  return hasil('valid', 'dokumen no-cache dan API 304 terlihat');
}

/** Latihan 17: laporan Lighthouse sebelum dan sesudah, dari localhost, sesudah lebih baru, CLS membaik (LCP dilaporkan). */
export function cekBukti17(dir) {
  const fSebelum = path.join(dir, '17-sebelum.json');
  const fSesudah = path.join(dir, '17-sesudah.json');
  if (!fs.existsSync(fSebelum) || !fs.existsSync(fSesudah)) return hasil('tidak ada', 'bukti/17-sebelum.json dan bukti/17-sesudah.json belum lengkap');
  const a = bacaJson(fSebelum);
  const b = bacaJson(fSesudah);
  if (!a || !b) return hasil('tidak valid', 'bukan file JSON Lighthouse');
  const metrik = r => ({
    url: r.finalDisplayedUrl ?? r.finalUrl ?? '',
    waktu: Date.parse(r.fetchTime ?? ''),
    lcp: r.audits?.['largest-contentful-paint']?.numericValue,
    cls: r.audits?.['cumulative-layout-shift']?.numericValue,
  });
  const s = metrik(a);
  const t = metrik(b);
  if (![s.lcp, s.cls, t.lcp, t.cls].every(v => typeof v === 'number') || Number.isNaN(s.waktu) || Number.isNaN(t.waktu)) {
    return hasil('tidak valid', 'bukan laporan Lighthouse yang lengkap');
  }
  if (!isLocal(s.url) || !isLocal(t.url)) return hasil('tidak valid', 'laporan bukan dari localhost');
  if (t.waktu <= s.waktu) return hasil('tidak valid', 'laporan "sesudah" tidak lebih baru dari "sebelum"');
  // LCP simulasi Lighthouse berfluktuasi ±10–20% antar-run, jadi hanya dilaporkan; yang wajib membaik adalah CLS.
  if (!(t.cls < s.cls)) return hasil('tidak valid', 'CLS belum membaik');
  return hasil('valid', `LCP ${Math.round(s.lcp)}→${Math.round(t.lcp)} ms, CLS ${s.cls.toFixed(2)}→${t.cls.toFixed(2)}`);
}
