import { getClaim } from '@/data/claims';
import { respondWithEtag } from '@latihan/15-cache-http/cache';

export const dynamic = 'force-dynamic';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const claim = getClaim(id);
  if (!claim) return Response.json({ title: 'Klaim tidak ditemukan' }, { status: 404 });
  return respondWithEtag(req, claim);
}
