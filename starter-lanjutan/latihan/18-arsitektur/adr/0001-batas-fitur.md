# ADR 0001 — Fitur hanya saling bicara lewat API publik

- **Status:** Diterima
- **Tanggal:** 2026-03-02
- **Pengambil keputusan:** Tim Platform Front End, perwakilan tim Klaim dan tim Pembayaran

## Konteks
Aplikasi klaim dikerjakan oleh empat tim. Setiap fitur (`fitur/klaim`, `fitur/pembayaran`, …) punya pemilik.
Pada kuartal lalu, tim Pembayaran mengganti cara menghitung pembulatan di `internal/hitung.ts`. Tiga layar milik tim
Klaim ikut rusak di produksi, karena ternyata mereka mengimpor fungsi internal itu langsung. Tidak ada yang tahu
ketergantungan itu ada sampai user melapor.

Di saat yang sama, ada tujuh variasi tombol "biru" di aplikasi, dengan ukuran sentuh dan gaya fokus yang berbeda-beda.
Audit aksesibilitas menemukan sebagian tidak bisa terlihat saat dinavigasi dengan keyboard.

## Keputusan
1. Setiap fitur memiliki **satu pintu**: `fitur/<nama>/index.ts`. Fitur lain hanya boleh mengimpor dari situ.
   Isi folder `internal/` boleh diubah pemiliknya kapan saja tanpa memberi tahu tim lain.
2. Elemen interaktif dasar (tombol, lencana, input) memakai komponen **design system** dari `@/ds`.
3. Kedua aturan ditegakkan **otomatis** oleh ESLint (`no-restricted-imports`, `no-restricted-syntax`) di CI, bukan
   lewat ingatan reviewer.

## Konsekuensi
- **Positif:** perubahan internal sebuah fitur tidak bisa diam-diam merusak fitur lain. Perbaikan aksesibilitas
  tombol cukup dilakukan sekali di `@/ds`.
- **Negatif:** kadang tim harus menambah ekspor ke `index.ts` (dan meminta review pemilik fitur) sebelum bisa
  memakai sebuah fungsi. Ini disengaja: API publik adalah janji yang dijaga.
- **Ditolak:** monorepo dengan paket terpisah per fitur. Isolasinya lebih kuat, tapi biaya build dan rilisnya terlalu
  besar untuk ukuran tim saat ini.
