import fs from 'node:fs';
import path from 'node:path';
import { ESLint } from 'eslint';
import { render, screen } from '@testing-library/react';
import { getClaim } from '@/data/claims';
import { RingkasanKlaim } from './fitur/klaim/RingkasanKlaim';

describe('Latihan 18: batas modul dan design system', () => {
  it('ESLint bersih: tidak ada impor ke "internal" fitur lain dan tidak ada <button> buatan sendiri', async () => {
    // allowInlineConfig: false → komentar `eslint-disable` di kode tidak dihiraukan.
    const eslint = new ESLint({ allowInlineConfig: false });
    const folder = path.join(__dirname, 'fitur');
    const file = path.join(folder, 'klaim', 'RingkasanKlaim.tsx');
    expect(await eslint.isPathIgnored(file)).toBe(false);
    const hasil = await eslint.lintFiles([folder]);
    const pesan = hasil.flatMap(r => r.messages.map(m => `${path.relative(folder, r.filePath)}:${m.line} ${m.message}`));
    expect(pesan).toEqual([]);
  }, 30_000);

  it('RingkasanKlaim tidak mengimpor bagian internal fitur pembayaran', () => {
    const kode = fs.readFileSync(path.join(__dirname, 'fitur', 'klaim', 'RingkasanKlaim.tsx'), 'utf8');
    expect(kode).not.toMatch(/pembayaran\/internal/);
  });

  it('tombol aksi berasal dari design system (Tombol dari @/ds)', () => {
    render(<RingkasanKlaim claim={getClaim('c-1')!} sudahDibayar="25000000" />);
    expect(screen.getByRole('button', { name: 'Ajukan pembayaran' })).toHaveAttribute('data-ds', 'tombol');
  });

  it('sisa pembayaran tetap benar setelah impor diganti ke API publik fitur pembayaran', () => {
    render(<RingkasanKlaim claim={getClaim('c-1')!} sudahDibayar="25000000" />);
    expect(screen.getByText(/Sisa pembayaran/)).toHaveTextContent('Rp 100.000.000');
  });
});
