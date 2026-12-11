// "Database" internal. File ini hanya boleh dipakai di server: isinya data sensitif.
import { getClaim } from '@/data/claims';

const CATATAN_INVESTIGASI: Record<string, string> = {
  'c-1': 'RAHASIA: indikasi klaim ganda dengan polis lain, menunggu hasil investigasi SIU.',
};

export function ambilKlaimInternal(id: string) {
  const claim = getClaim(id);
  if (!claim) return undefined;
  return { claim, catatanInvestigasi: CATATAN_INVESTIGASI[id] ?? null, jumlahDokumen: 4 };
}
