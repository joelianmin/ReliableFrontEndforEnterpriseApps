import type { ButtonHTMLAttributes } from 'react';

type Varian = 'utama' | 'sekunder' | 'bahaya';

const WARNA: Record<Varian, { background: string; color: string }> = {
  utama: { background: '#0b5cad', color: '#fff' },
  sekunder: { background: '#e8eef5', color: '#0b2540' },
  bahaya: { background: '#b42318', color: '#fff' },
};

/** Tombol design system. Fokus terlihat, ukuran sentuh minimal 44 px, warna dari token. */
export function Tombol({ varian = 'utama', style, type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { varian?: Varian }) {
  return (
    <button
      {...props}
      type={type}
      data-ds="tombol"
      style={{ ...WARNA[varian], border: 0, borderRadius: 6, minHeight: 44, padding: '0 16px', font: 'inherit', cursor: 'pointer', ...style }}
    />
  );
}
