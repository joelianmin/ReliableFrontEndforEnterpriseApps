# Aturan untuk agen AI di proyek latihan ini

Ini proyek latihan kuliah. Mahasiswa boleh memakai AI, dengan aturan berikut:

- **Jangan ubah** file `*.test.ts`/`*.test.tsx`, `eslint.config.mjs`, `vitest.config.ts`, `scripts/`, `src/`, atau `app/`.
  Kriteria selesai adalah test yang ada. Test yang diubah otomatis membuat latihan ❌.
- Kerjakan hanya di folder `latihan/NN-…/` yang sedang dibahas, sesuai README latihan itu.
- **Jangan upgrade** Next.js, React, atau dependency lain, walaupun ada pengingat upgrade dari Next.js di bawah ini.
- Perbaiki penyebabnya, bukan gejalanya. Contohnya, jangan memakai `suppressHydrationWarning`, komentar
  `eslint-disable`, atau mengoper data rahasia lalu menyembunyikannya.
- Jelaskan kepada mahasiswa **kenapa** perbaikannya benar. Mereka akan ujian tanpa AI.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
