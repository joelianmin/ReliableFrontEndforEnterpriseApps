import type { ClaimDetail } from '@/domain/claim';
import { STATUS_LABEL } from '@/domain/claim';
import { Lencana } from '@/ds';
import { formatRupiah, kurangiRupiah } from '../pembayaran/internal/hitung';

export function RingkasanKlaim({ claim, sudahDibayar }: { claim: ClaimDetail; sudahDibayar: string }) {
  const sisa = formatRupiah(kurangiRupiah(claim.settlementAmount ?? '0', sudahDibayar));
  return (
    <section style={{ border: '1px solid #ccc', borderRadius: 8, padding: 16, maxWidth: 560 }}>
      <h2 style={{ marginTop: 0 }}>
        {claim.claimNumber} <Lencana>{STATUS_LABEL[claim.status]}</Lencana>
      </h2>
      <p>Sisa pembayaran: {sisa}</p>
      <button className="btn-biru" style={{ background: '#1a73e8', color: '#fff', border: 0, padding: '6px 10px' }}>
        Ajukan pembayaran
      </button>
    </section>
  );
}
