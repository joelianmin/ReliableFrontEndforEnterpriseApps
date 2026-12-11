'use client';

import { useEffect, useState } from 'react';

/** Pengumuman yang datang belakangan (misalnya dari layanan lain, ±1 detik setelah halaman tampil). */
export function Banner() {
  const [pesan, setPesan] = useState<string | null>(null);
  useEffect(() => {
    const id = setTimeout(() => setPesan('Pemeliharaan sistem Sabtu 21.00–23.00 WIB. Simpan pekerjaanmu sebelum itu.'), 1000);
    return () => clearTimeout(id);
  }, []);
  if (!pesan) return null;
  return (
    <div role="region" aria-label="Pengumuman" style={{ background: '#fff4ce', padding: '16px 12px', marginBottom: 12 }}>
      {pesan}
    </div>
  );
}
