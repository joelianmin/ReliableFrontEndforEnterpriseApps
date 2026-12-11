// API PUBLIK fitur pembayaran. Fitur lain hanya boleh mengimpor dari file ini.
import { formatRupiah, kurangiRupiah } from './internal/hitung';

/** Sisa pembayaran klaim, sudah diformat (contoh: "Rp 100.000.000"). */
export function sisaPembayaran(nilaiPenyelesaian: string | null, sudahDibayar: string): string {
  return formatRupiah(kurangiRupiah(nilaiPenyelesaian ?? '0', sudahDibayar));
}
