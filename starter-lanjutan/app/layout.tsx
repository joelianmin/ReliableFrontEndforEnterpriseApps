import type { ReactNode } from 'react';

export const metadata = { title: 'Latihan Lanjutan — Front End Enterprise' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0, padding: '1rem' }}>{children}</body>
    </html>
  );
}
