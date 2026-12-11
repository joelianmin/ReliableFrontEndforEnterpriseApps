import fs from 'node:fs';
import path from 'node:path';
import { act } from 'react';
import { renderToString } from 'react-dom/server';
import { hydrateRoot } from 'react-dom/client';
import { screen } from '@testing-library/react';
import { getClaim } from '@/data/claims';
import { KartuKlaim } from './KartuKlaim';

const claim = getClaim('c-1')!;

/** Render seperti di server (tanpa window), lalu hydrate di "browser" 5 menit kemudian. */
async function renderLaluHydrate() {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-12-11T02:00:00Z'));
  vi.stubGlobal('window', undefined);
  const html = renderToString(<KartuKlaim claim={claim} />);
  vi.unstubAllGlobals();

  vi.setSystemTime(new Date('2026-12-11T02:05:00Z'));
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.appendChild(container);
  const onRecoverableError = vi.fn();
  // React juga melaporkan atribut yang berbeda (mis. id acak) lewat console.error.
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
  await act(async () => {
    hydrateRoot(container, <KartuKlaim claim={claim} />, { onRecoverableError });
  });
  vi.useRealTimers();
  const peringatan = consoleError.mock.calls.map(c => c.map(String).join(' ')).filter(m => /hydrat|didn't match/i.test(m));
  return { onRecoverableError, peringatan };
}

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('Latihan 13: hydration mismatch', () => {
  it('HTML dari server sama dengan render pertama di browser (tidak ada hydration error)', async () => {
    const { onRecoverableError, peringatan } = await renderLaluHydrate();
    const pesan = [...onRecoverableError.mock.calls.map(c => String((c[0] as Error)?.message ?? c[0])), ...peringatan];
    expect(pesan, `Hydration error:\n${pesan.join('\n')}`).toEqual([]);
  });

  it('waktu "Diperbarui" berasal dari data klaim, dalam zona waktu Jakarta', async () => {
    await renderLaluHydrate();
    expect(screen.getByText(/Diperbarui/)).toHaveTextContent('1 Des 2026');
    expect(screen.getByText(/Diperbarui/)).toHaveTextContent('10.15');
  });

  it('label "Catatan" terhubung ke input-nya', async () => {
    await renderLaluHydrate();
    expect(screen.getByLabelText('Catatan')).toBeInstanceOf(HTMLTextAreaElement);
  });

  it('tidak menyembunyikan gejala: tanpa suppressHydrationWarning, Math.random, atau cabang typeof window', () => {
    // Komentar diabaikan: yang dicek adalah kode yang benar-benar berjalan.
    const kode = fs.readFileSync(path.join(__dirname, 'KartuKlaim.tsx'), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
    expect(kode, 'suppressHydrationWarning hanya menyembunyikan peringatan; perbedaannya tetap ada').not.toMatch(/suppressHydrationWarning/);
    expect(kode, 'Math.random menghasilkan nilai berbeda di server dan browser').not.toMatch(/Math\.random/);
    expect(kode, 'typeof window bernilai berbeda di server dan browser').not.toMatch(/typeof\s+window/);
  });

  it('nomor polis tampil lengkap', async () => {
    await renderLaluHydrate();
    expect(screen.getByText(claim.policyNumber)).toBeInTheDocument();
  });
});
