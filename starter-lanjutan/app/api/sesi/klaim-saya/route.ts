import { listClaims } from '@/data/claims';
import { corsHeaders } from '@latihan/16-cookie/session';

export const dynamic = 'force-dynamic';

export function GET(req: Request) {
  const cors = corsHeaders(req.headers.get('Origin'));
  const sesi = /(?:^|;\s*)sesi=([^;]+)/.exec(req.headers.get('Cookie') ?? '')?.[1];
  if (!sesi) return Response.json({ title: 'Belum login: cookie sesi tidak diterima server' }, { status: 401, headers: cors });
  return Response.json(listClaims(3), { headers: cors });
}
