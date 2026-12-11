// @vitest-environment node
import fs from 'node:fs';
import path from 'node:path';

const baca = (f: string) => fs.readFileSync(path.join(__dirname, f), 'utf8');
const pakaiClient = (f: string) => /^\s*(\/\/[^\n]*\n|\/\*[\s\S]*?\*\/\s*)*['"]use client['"]/.test(baca(f));
const fileKode = fs.readdirSync(__dirname).filter(f => /\.tsx?$/.test(f) && !f.includes('.test.'));

describe('Latihan 14: batas server/client', () => {
  it('HalamanKlaim adalah Server Component (tanpa "use client")', () => {
    expect(pakaiClient('HalamanKlaim.tsx')).toBe(false);
  });

  it('TombolSetujui (punya state dan onClick) adalah Client Component', () => {
    expect(pakaiClient('TombolSetujui.tsx')).toBe(true);
  });

  it('tidak ada Client Component yang mengimpor db.ts (data rahasia tidak ikut terkirim ke browser)', () => {
    const pelanggar = fileKode.filter(f => pakaiClient(f) && /from\s+['"]\.\/db['"]/.test(baca(f)));
    expect(pelanggar).toEqual([]);
  });
});
