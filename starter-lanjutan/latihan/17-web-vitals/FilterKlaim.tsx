'use client';

import { useMemo, useState } from 'react';
import { listClaims } from '@/data/claims';
import { hitungRingkasan } from './ringkasan';

const KLAIM = listClaims(5000);
const RUPIAH = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

export function FilterKlaim() {
  const [q, setQ] = useState('');
  const ringkasan = useMemo(() => hitungRingkasan(KLAIM, q), [q]);
  return (
    <section>
      <label>
        Cari klaim <input type="search" value={q} onChange={e => setQ(e.target.value)} />
      </label>
      <p>Filter: {q}</p>
      <p>
        {ringkasan.jumlah} klaim · total {RUPIAH.format(Number(ringkasan.totalRupiah))}
      </p>
    </section>
  );
}
