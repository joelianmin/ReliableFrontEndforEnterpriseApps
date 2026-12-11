// @vitest-environment node
import { getClaim } from '@/data/claims';
import { cacheHeadersFor, respondWithEtag } from './cache';

const claim = getClaim('c-1')!;
const req = (headers: Record<string, string> = {}) => new Request('http://localhost:3000/api/claims/c-1', { headers });

describe('Latihan 15: Cache-Control', () => {
  it('dokumen HTML selalu dicek ulang ke server (no-cache)', () => {
    expect(cacheHeadersFor('/latihan/15')['Cache-Control']).toMatch(/no-cache/);
    expect(cacheHeadersFor('/latihan/15')['Cache-Control']).not.toMatch(/max-age=31536000/);
  });

  it('aset ber-hash boleh disimpan setahun dan tidak pernah berubah (immutable)', () => {
    const cc = cacheHeadersFor('/latihan/15/aset/app.3f9a1c.js')['Cache-Control'];
    expect(cc).toMatch(/max-age=31536000/);
    expect(cc).toMatch(/immutable/);
  });
});

describe('Latihan 15: ETag dan 304', () => {
  it('respons pertama: 200 dengan ETag', async () => {
    const res = respondWithEtag(req(), claim);
    expect(res.status).toBe(200);
    expect(res.headers.get('ETag')).toBeTruthy();
    expect(await res.json()).toMatchObject({ id: 'c-1' });
  });

  it('If-None-Match sama dengan ETag: 304 tanpa body', async () => {
    const etag = respondWithEtag(req(), claim).headers.get('ETag')!;
    const res = respondWithEtag(req({ 'If-None-Match': etag }), claim);
    expect(res.status).toBe(304);
    expect(await res.text()).toBe('');
  });

  it('ETag berubah saat versi klaim berubah, sehingga data baru dikirim (200)', () => {
    const etagLama = respondWithEtag(req(), claim).headers.get('ETag')!;
    const res = respondWithEtag(req({ 'If-None-Match': etagLama }), { ...claim, version: claim.version + 1 });
    expect(res.status).toBe(200);
    expect(res.headers.get('ETag')).not.toBe(etagLama);
  });

  it('respons API boleh disimpan browser tetapi wajib dicek ulang (no-cache, bukan no-store)', () => {
    const cc = respondWithEtag(req(), claim).headers.get('Cache-Control') ?? '';
    expect(cc).toMatch(/no-cache/);
    expect(cc).not.toMatch(/no-store/);
  });
});
