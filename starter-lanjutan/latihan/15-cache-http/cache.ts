import type { ClaimDetail } from '@/domain/claim';

/** Header cache untuk setiap path aplikasi kecil di /latihan/15. */
export function cacheHeadersFor(path: string): Record<string, string> {
  if (path.endsWith('.js')) {
    return { 'Cache-Control': 'no-store' };
  }
  // Dokumen HTML: "biar cepat", simpan setahun.
  return { 'Cache-Control': 'public, max-age=31536000' };
}

/** Respons JSON untuk data klaim. */
export function respondWithEtag(_req: Request, claim: ClaimDetail): Response {
  return Response.json(claim, { headers: { 'Cache-Control': 'no-store' } });
}
