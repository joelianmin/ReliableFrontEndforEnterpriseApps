import { HalamanKlaim } from '@latihan/14-batas-server-client/HalamanKlaim';

// Dirender setiap request (bukan saat build), supaya error di latihan ini hanya muncul di halaman ini.
export const dynamic = 'force-dynamic';

export default function Halaman14() {
  return (
    <main>
      <h1>Latihan 14 · Batas server/client</h1>
      <HalamanKlaim id="c-1" />
    </main>
  );
}
