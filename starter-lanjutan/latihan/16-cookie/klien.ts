/** Ambil daftar klaim milik user yang sedang login. API ada di origin lain (api.asuransi.co.id). */
export function ambilKlaimSaya(baseUrl: string): Promise<Response> {
  return fetch(`${baseUrl}/api/sesi/klaim-saya`);
}
