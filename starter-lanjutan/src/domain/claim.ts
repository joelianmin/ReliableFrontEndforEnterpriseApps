// Model domain klaim asuransi (sama dengan starter-latihan, tanpa Zod).
export const CLAIM_STATUSES = [
  'FNOL_DRAFT',
  'COVERAGE_VERIFICATION',
  'PENDING_AUTHORITY',
  'SETTLEMENT_APPROVED',
  'SETTLED',
  'DECLINED',
] as const;
export type ClaimStatus = (typeof CLAIM_STATUSES)[number];

export interface ClaimDetail {
  id: string;
  claimNumber: string;
  policyNumber: string;
  insuredName: string;
  status: ClaimStatus;
  version: number;
  /** Uang sebagai string (rupiah, tanpa desimal). */
  settlementAmount: string | null;
  /** Tanggal kalender, YYYY-MM-DD. */
  lossDate: string;
  /** Waktu terakhir diubah, ISO 8601 UTC. */
  updatedAt: string;
  updatedBy: string;
}

export type ClaimSummary = Pick<ClaimDetail, 'id' | 'claimNumber' | 'policyNumber' | 'insuredName' | 'status' | 'settlementAmount'>;

export const STATUS_LABEL: Record<ClaimStatus, string> = {
  FNOL_DRAFT: 'Draf FNOL',
  COVERAGE_VERIFICATION: 'Verifikasi pertanggungan',
  PENDING_AUTHORITY: 'Menunggu otorisasi',
  SETTLEMENT_APPROVED: 'Penyelesaian disetujui',
  SETTLED: 'Selesai',
  DECLINED: 'Ditolak',
};
