// "Login": server membuat token sesi dan mengirimnya sebagai cookie.
import { sessionCookie } from '@latihan/16-cookie/session';

export function POST(req: Request) {
  const token = `t-${crypto.randomUUID().slice(0, 8)}`;
  const secure = new URL(req.url).protocol === 'https:';
  return Response.json({ masuk: true }, { headers: { 'Set-Cookie': sessionCookie(token, { secure }) } });
}
