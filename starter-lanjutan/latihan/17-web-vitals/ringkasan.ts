import type { ClaimSummary } from '@/domain/claim';

export interface Ringkasan {
  jumlah: number;
  totalRupiah: string;
}

/** Perhitungan yang sengaja berat (±100–300 ms di laptop biasa untuk 5.000 klaim). Jangan diubah. */
export function hitungRingkasan(rows: ClaimSummary[], q: string): Ringkasan {
  const kata = q.trim().toLowerCase();
  let total = 0n;
  let jumlah = 0;
  for (const r of rows) {
    // Simulasi aturan bisnis yang mahal (normalisasi teks berulang).
    let teks = `${r.insuredName} ${r.claimNumber} ${r.policyNumber}`;
    for (let i = 0; i < 20; i++) teks = teks.normalize('NFKD').toLowerCase();
    if (kata === '' || teks.includes(kata)) {
      jumlah++;
      total += BigInt(r.settlementAmount ?? '0');
    }
  }
  return { jumlah, totalRupiah: total.toString() };
}
