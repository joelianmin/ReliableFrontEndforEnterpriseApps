import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['node_modules/**', '.next/**', 'solusi/**', '.verifikasi/**', 'scripts/**', 'next-env.d.ts'] },
  ...tseslint.configs.recommended,
);
