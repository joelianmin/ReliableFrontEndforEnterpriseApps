// @vitest-environment node
import { ambilKlaimSaya } from './klien';
import { corsHeaders, sessionCookie } from './session';

const atribut = (cookie: string) => cookie.split(';').map(s => s.trim().toLowerCase());

describe('Latihan 16: cookie sesi', () => {
  it('cookie sesi tidak bisa dibaca JavaScript (HttpOnly) dan berlaku untuk semua path', () => {
    const a = atribut(sessionCookie('t-123', { secure: false }));
    expect(a[0]).toBe('sesi=t-123');
    expect(a).toContain('httponly');
    expect(a).toContain('path=/');
  });

  it('cookie memakai SameSite=Lax', () => {
    expect(atribut(sessionCookie('t-123', { secure: false }))).toContain('samesite=lax');
  });

  it('Secure hanya dipasang di produksi (HTTPS)', () => {
    expect(atribut(sessionCookie('t-123', { secure: false }))).not.toContain('secure');
    expect(atribut(sessionCookie('t-123', { secure: true }))).toContain('secure');
  });
});

describe('Latihan 16: CORS dengan kredensial', () => {
  it('origin yang diizinkan dipantulkan persis, dengan Allow-Credentials dan Vary: Origin', () => {
    const h = corsHeaders('https://app.asuransi.co.id');
    expect(h['Access-Control-Allow-Origin']).toBe('https://app.asuransi.co.id');
    expect(h['Access-Control-Allow-Credentials']).toBe('true');
    expect(h['Vary']).toMatch(/Origin/);
  });

  it('origin lain tidak diberi izin sama sekali (bukan *)', () => {
    const h = corsHeaders('https://jahat.example');
    expect(h['Access-Control-Allow-Origin']).toBeUndefined();
  });
});

describe('Latihan 16: klien', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('request lintas origin menyertakan cookie (credentials: include)', async () => {
    const fetchSpy = vi.fn(async () => new Response('[]'));
    vi.stubGlobal('fetch', fetchSpy);
    await ambilKlaimSaya('https://api.asuransi.co.id');
    expect(fetchSpy).toHaveBeenCalledWith('https://api.asuransi.co.id/api/sesi/klaim-saya', expect.objectContaining({ credentials: 'include' }));
  });
});
