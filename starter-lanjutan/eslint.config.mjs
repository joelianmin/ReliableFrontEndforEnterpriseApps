import tseslint from 'typescript-eslint';

// Batas fitur (lihat latihan/18-arsitektur/adr/0001-batas-fitur.md): fitur lain hanya boleh memakai API publik
// (index.ts) sebuah fitur, dan elemen interaktif dasar memakai komponen design system dari '@/ds'.
const aturanFitur = (fiturLain) => ({
  'no-restricted-imports': [
    'error',
    {
      patterns: [
        {
          group: [`**/${fiturLain}/internal`, `**/${fiturLain}/internal/**`],
          message: `Jangan impor bagian internal fitur ${fiturLain}. Pakai API publiknya: '../${fiturLain}' (index.ts). Lihat ADR 0001.`,
        },
      ],
    },
  ],
  'no-restricted-syntax': [
    'error',
    {
      selector: "JSXOpeningElement[name.name='button']",
      message: "Jangan membuat <button> sendiri di kode fitur. Pakai <Tombol> dari '@/ds'.",
    },
  ],
});

export default tseslint.config(
  { ignores: ['node_modules/**', '.next/**', 'solusi/**', 'scripts/**', 'next-env.d.ts'] },
  ...tseslint.configs.recommended,
  { rules: { '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }] } },
  { files: ['**/18-arsitektur/fitur/klaim/**/*.{ts,tsx}'], rules: aturanFitur('pembayaran') },
  { files: ['**/18-arsitektur/fitur/pembayaran/**/*.{ts,tsx}'], rules: aturanFitur('klaim') },
);
