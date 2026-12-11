// "index.html" aplikasi kecil latihan 15. Header cache-nya ditentukan oleh latihan/15-cache-http/cache.ts.
import { cacheHeadersFor } from '@latihan/15-cache-http/cache';
import { VERSI_APLIKASI } from '@latihan/15-cache-http/versi';

export const dynamic = 'force-dynamic';

export function GET() {
  const html = `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><title>Latihan 15 · Versi lama setelah deploy</title></head>
<body style="font-family: system-ui, sans-serif; padding: 1rem">
  <h1>Latihan 15 · Versi lama setelah deploy</h1>
  <p>HTML ini merujuk aset <code>app.${VERSI_APLIKASI}.js</code>.</p>
  <p>Versi yang berjalan: <strong id="versi">(memuat…)</strong></p>
  <p>Klaim: <span id="klaim">(memuat…)</span></p>
  <p><a href="/">← Beranda</a></p>
  <script src="/latihan/15/aset/app.${VERSI_APLIKASI}.js"></script>
</body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', ...cacheHeadersFor('/latihan/15') } });
}
