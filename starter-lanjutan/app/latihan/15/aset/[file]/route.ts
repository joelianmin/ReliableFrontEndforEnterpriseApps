// Aset JavaScript "hasil build" (app.<hash>.js). Isinya menampilkan versinya sendiri, lalu mengambil data klaim.
import { cacheHeadersFor } from '@latihan/15-cache-http/cache';

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const hash = /^app\.([0-9a-f]+)\.js$/.exec(file)?.[1];
  if (!hash) return new Response('Tidak ditemukan', { status: 404 });
  const js = `document.getElementById('versi').textContent = ${JSON.stringify(hash)};
fetch('/api/claims/c-1')
  .then(r => r.json())
  .then(c => { document.getElementById('klaim').textContent = c.claimNumber + ' (versi data ' + c.version + ')'; });`;
  return new Response(js, {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8', ...cacheHeadersFor(`/latihan/15/aset/${file}`) },
  });
}
