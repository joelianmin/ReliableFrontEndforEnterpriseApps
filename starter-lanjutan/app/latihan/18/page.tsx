import { getClaim } from '@/data/claims';
import { RingkasanKlaim } from '@latihan/18-arsitektur/fitur/klaim/RingkasanKlaim';

export default function Halaman18() {
  return (
    <main>
      <h1>Latihan 18 · Design system &amp; batas modul</h1>
      <RingkasanKlaim claim={getClaim('c-1')!} sudahDibayar="25000000" />
    </main>
  );
}
