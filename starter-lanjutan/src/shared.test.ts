import { STATUS_LABEL } from '@/domain/claim';
import { getClaim, listClaims } from '@/data/claims';

describe('data bersama', () => {
  it('getClaim mengembalikan klaim c-1 dengan versi dan waktu ubah', () => {
    const c = getClaim('c-1');
    expect(c?.version).toBe(7);
    expect(c?.updatedAt).toBe('2026-12-01T03:15:00Z');
  });

  it('getClaim untuk id tak dikenal mengembalikan undefined', () => {
    expect(getClaim('tidak-ada')).toBeUndefined();
  });

  it('listClaims(n) menghasilkan n klaim dengan id unik dan label status', () => {
    const rows = listClaims(5000);
    expect(rows).toHaveLength(5000);
    expect(new Set(rows.map(r => r.id)).size).toBe(5000);
    for (const r of rows.slice(0, 6)) expect(STATUS_LABEL[r.status]).toBeTruthy();
  });
});
