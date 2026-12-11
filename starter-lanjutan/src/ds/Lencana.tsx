import type { ReactNode } from 'react';

/** Lencana status (design system). */
export function Lencana({ children }: { children: ReactNode }) {
  return (
    <span data-ds="lencana" style={{ background: '#eef4ff', color: '#0b2540', borderRadius: 999, padding: '2px 10px', fontSize: 14 }}>
      {children}
    </span>
  );
}
