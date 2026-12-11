import Link from 'next/link';

const LATIHAN = [
  ['13', 'Hydration mismatch'],
  ['14', 'Batas server/client'],
  ['15', 'Versi lama setelah deploy'],
  ['16', 'Cookie yang tidak terkirim'],
  ['17', 'Web Vitals'],
  ['18', 'Design system & batas modul'],
] as const;

export default function Beranda() {
  return (
    <main>
      <h1>Latihan Lanjutan</h1>
      <ul>
        {LATIHAN.map(([nn, judul]) => (
          <li key={nn}>
            <Link href={`/latihan/${nn}`}>
              {nn} · {judul}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
