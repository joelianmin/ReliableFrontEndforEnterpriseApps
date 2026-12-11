import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as ringkasan from './ringkasan';
import { HalamanDaftar } from './HalamanDaftar';

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('Latihan 17: LCP', () => {
  it('gambar utama (hero) tidak di-lazy-load dan diunduh dengan prioritas tinggi', () => {
    render(<HalamanDaftar />);
    const hero = screen.getByRole('img', { name: /kantor klaim/i });
    expect(hero).not.toHaveAttribute('loading', 'lazy');
    expect(hero).toHaveAttribute('fetchpriority', 'high');
  });
});

describe('Latihan 17: CLS', () => {
  it('setiap gambar punya width dan height, supaya ruangnya disediakan sebelum gambar selesai diunduh', () => {
    render(<HalamanDaftar />);
    for (const img of screen.getAllByRole('img')) {
      expect(img, img.getAttribute('alt') ?? '').toHaveAttribute('width');
      expect(img, img.getAttribute('alt') ?? '').toHaveAttribute('height');
    }
  });

  it('wadah pengumuman sudah ada dan punya tinggi minimum sebelum pengumuman muncul', () => {
    vi.useFakeTimers();
    render(<HalamanDaftar />);
    const wadah = screen.getByRole('region', { name: 'Pengumuman' });
    expect(Number.parseInt(wadah.style.minHeight || '0', 10)).toBeGreaterThan(0);
    act(() => vi.advanceTimersByTime(1500));
    expect(screen.getByRole('region', { name: 'Pengumuman' })).toBe(wadah);
  });
});

describe('Latihan 17: INP', () => {
  it('saat mengetik, teks filter tampil dulu; perhitungan berat menyusul (tidak memblokir input)', async () => {
    const user = userEvent.setup();
    const asli = ringkasan.hitungRingkasan;
    const urutan: string[] = [];
    vi.spyOn(ringkasan, 'hitungRingkasan').mockImplementation((rows, q) => {
      // Saat perhitungan untuk q dijalankan, apakah layar sudah menampilkan "Filter: q"?
      urutan.push(`${q}:${document.body.textContent?.includes(`Filter: ${q}`) ? 'sudah tampil' : 'belum tampil'}`);
      return asli(rows, q);
    });
    render(<HalamanDaftar />);
    await user.type(screen.getByRole('searchbox', { name: 'Cari klaim' }), 'Budi');
    const untukBudi = urutan.filter(u => u.startsWith('Budi:'));
    expect(untukBudi.length).toBeGreaterThan(0);
    expect(untukBudi).toEqual(untukBudi.map(() => 'Budi:sudah tampil'));
  });
});
