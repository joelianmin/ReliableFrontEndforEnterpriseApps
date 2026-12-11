import { getClaim } from '@/data/claims';
import { KartuKlaim } from '@latihan/13-hydration/KartuKlaim';

export default function Halaman13() {
  const claim = getClaim('c-1')!;
  return (
    <main>
      <h1>Latihan 13 · Hydration mismatch</h1>
      <p>Buka DevTools → Console, lalu muat ulang halaman ini.</p>
      <KartuKlaim claim={claim} />
    </main>
  );
}
