import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@latihan': path.join(__dirname, process.env.LATIHAN_DIR ?? 'latihan'),
      '@': path.join(__dirname, 'src'),
      // 'server-only' melempar error di luar React Server; di test kita netralkan.
      'server-only': path.join(__dirname, 'src/test/server-only.ts'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test/setup.ts'],
    include: ['**/*.test.{ts,tsx}'],
    exclude: ['node_modules/**', '.next/**', 'solusi/**'],
  },
});
