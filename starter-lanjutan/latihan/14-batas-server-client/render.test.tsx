// @vitest-environment node
import { renderToString } from 'react-dom/server';
import { PanelRingkas } from './PanelRingkas';

describe('Latihan 14: render di server (tanpa window)', () => {
  it('PanelRingkas bisa dirender di server tanpa error "window is not defined"', () => {
    expect(() => renderToString(<PanelRingkas jumlahDokumen={4} />)).not.toThrow();
  });

  it('HTML server memuat jumlah dokumen', () => {
    // React menyisipkan <!-- --> di antara potongan teks; abaikan.
    expect(renderToString(<PanelRingkas jumlahDokumen={4} />).replace(/<!-- -->/g, '')).toContain('4 dokumen');
  });
});
