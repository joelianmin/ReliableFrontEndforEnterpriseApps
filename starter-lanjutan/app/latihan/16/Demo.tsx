'use client';

import { useState } from 'react';
import { ambilKlaimSaya } from '@latihan/16-cookie/klien';

export function Demo() {
  const [log, setLog] = useState<string[]>([]);
  const tulis = (s: string) => setLog(l => [...l, s]);
  return (
    <div>
      <p>
        <button type="button" onClick={async () => { const r = await fetch('/api/sesi', { method: 'POST' }); tulis(`Masuk → ${r.status}`); }}>
          1. Masuk
        </button>{' '}
        <button type="button" onClick={async () => { const r = await ambilKlaimSaya(''); tulis(`Ambil klaim saya → ${r.status} ${await r.text()}`); }}>
          2. Ambil klaim saya
        </button>{' '}
        <button type="button" onClick={() => tulis(`document.cookie = "${document.cookie}"`)}>3. Apa yang bisa dibaca JavaScript?</button>
      </p>
      <pre style={{ background: '#f4f6f8', padding: 12, whiteSpace: 'pre-wrap' }}>{log.join('\n') || '(belum ada)'}</pre>
    </div>
  );
}
