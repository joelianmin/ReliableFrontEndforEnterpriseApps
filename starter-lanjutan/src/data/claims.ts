import { CLAIM_STATUSES, type ClaimDetail, type ClaimSummary } from '@/domain/claim';

const CLAIMS: Record<string, ClaimDetail> = {
  'c-1': {
    id: 'c-1',
    claimNumber: 'CLM-2026-000001',
    policyNumber: 'POL-MTR-2026-00012345-JAKARTA-SELATAN-KEBAYORAN-BARU-PERMATA-HIJAU-RUKO-BLOK-C-NO-17-PERLUASAN-BANJIR-HURU-HARA',
    insuredName: 'Budi Santoso',
    status: 'PENDING_AUTHORITY',
    version: 7,
    settlementAmount: '125000000',
    lossDate: '2026-10-10',
    updatedAt: '2026-12-01T03:15:00Z',
    updatedBy: 'Rina (Claims Handler)',
  },
};

export function getClaim(id: string): ClaimDetail | undefined {
  const c = CLAIMS[id];
  return c ? { ...c } : undefined;
}

const NAMES = ['Budi Santoso', 'Siti Aminah', 'Agus Pratama', 'Dewi Lestari', 'Rudi Hartono', 'Maya Sari'];

export function listClaims(n: number): ClaimSummary[] {
  return Array.from({ length: n }, (_, i) => ({
    id: `c-${i + 1}`,
    claimNumber: `CLM-2026-${String(i + 1).padStart(6, '0')}`,
    policyNumber: `POL-MTR-2026-${String(10000 + i)}`,
    insuredName: NAMES[i % NAMES.length]!,
    status: CLAIM_STATUSES[i % CLAIM_STATUSES.length]!,
    settlementAmount: String((i % 50) * 1_000_000 + 2_500_000),
  }));
}
