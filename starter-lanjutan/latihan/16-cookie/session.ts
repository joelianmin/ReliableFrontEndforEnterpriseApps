// Konfigurasi sesi. Di produksi: front end di https://app.asuransi.co.id, API di https://api.asuransi.co.id.
export const ORIGIN_DIIZINKAN = ['https://app.asuransi.co.id', 'http://localhost:3000'];

/** Header Set-Cookie untuk token sesi. */
export function sessionCookie(token: string, { secure }: { secure: boolean }): string {
  return `sesi=${token}; SameSite=None${secure ? '; Secure' : ''}`;
}

/** Header CORS untuk respons API. */
export function corsHeaders(_origin: string | null): Record<string, string> {
  return { 'Access-Control-Allow-Origin': '*' };
}
