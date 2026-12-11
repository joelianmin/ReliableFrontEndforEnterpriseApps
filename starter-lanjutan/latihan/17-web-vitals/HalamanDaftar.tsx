'use client';

import { Banner } from './Banner';
import { FilterKlaim } from './FilterKlaim';

export function HalamanDaftar() {
  return (
    <div style={{ maxWidth: 960 }}>
      <Banner />
      <img src="/latihan17/hero.jpg" alt="Kantor klaim asuransi" loading="lazy" style={{ width: '100%', height: 'auto' }} />
      <h2>Daftar klaim</h2>
      <FilterKlaim />
      <img src="/latihan17/hero.jpg" alt="Ikon tim klaim" width={48} style={{ borderRadius: '50%' }} />
    </div>
  );
}
