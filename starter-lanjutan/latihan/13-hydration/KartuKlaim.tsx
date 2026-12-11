'use client';

import type { ClaimDetail } from '@/domain/claim';
import { STATUS_LABEL } from '@/domain/claim';

/** Kartu ringkas klaim. Dirender di server (SSR), lalu di-hydrate di browser. */
export function KartuKlaim({ claim }: { claim: ClaimDetail }) {
  const idCatatan = `catatan-${Math.random().toString(36).slice(2)}`;
  const nomorPolis =
    typeof window !== 'undefined' && window.innerWidth < 1280 ? `${claim.policyNumber.slice(0, 24)}…` : claim.policyNumber;

  return (
    <article style={{ border: '1px solid #ccc', borderRadius: 8, padding: 16, maxWidth: 640 }}>
      <h2 style={{ marginTop: 0 }}>{claim.claimNumber}</h2>
      <p>{STATUS_LABEL[claim.status]}</p>
      <p style={{ overflowWrap: 'anywhere' }}>{nomorPolis}</p>
      <p>Diperbarui: {new Date().toLocaleString('id-ID')}</p>
      <label htmlFor={idCatatan}>Catatan</label>
      <br />
      <textarea id={idCatatan} rows={3} cols={40} />
    </article>
  );
}
