'use client';

import { useState } from 'react';
import { STATUS_LABEL } from '@/domain/claim';
import { ambilKlaimInternal } from './db';
import { PanelRingkas } from './PanelRingkas';
import { TombolSetujui } from './TombolSetujui';

export function HalamanKlaim({ id }: { id: string }) {
  const data = ambilKlaimInternal(id);
  const [disetujui, setDisetujui] = useState(false);
  if (!data) return <p>Klaim tidak ditemukan.</p>;
  const { claim, jumlahDokumen } = data;
  return (
    <section>
      <h2>{claim.claimNumber}</h2>
      <p>Tertanggung: {claim.insuredName}</p>
      <p>Status: {STATUS_LABEL[claim.status]}</p>
      <PanelRingkas jumlahDokumen={jumlahDokumen} />
      <p>
        <TombolSetujui disetujui={disetujui} onSetujui={() => setDisetujui(true)} />
      </p>
    </section>
  );
}
