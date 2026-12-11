# Latihan Lanjutan 10 Jam — Fondasi senior, level junior

**6 latihan + membaca materi, 600 menit**, mengikuti [modul](Reliable_FrontEnd_Enterprise.md) bagian 14, 19, 20, dan 21.
Semua latihan ada di `starter-lanjutan/` (mulai dari [starter-lanjutan/README.md](starter-lanjutan/README.md)).

**Tujuannya:** memahami empat fondasi yang dipakai setiap hari di tim front end enterprise, di luar batas SPA:
di mana HTML dibuat, bagaimana byte berjalan dari server ke layar, bagaimana performa diukur, dan bagaimana aplikasi
besar dibagi antar-tim. Targetnya level junior: **menjelaskan, membaca, dan men-debug** di dalam keputusan yang sudah ada.

**AI boleh dipakai sepenuhnya saat latihan.** Ujian tulis dikerjakan tanpa AI, jadi setiap latihan ditutup dengan
*Cek mandiri ala ujian* yang dijawab sendiri.

| # | Latihan | Menit | Bagian modul | Yang dilatih | Cek Pemahaman |
|---|---|---|---|---|---|
| — | Persiapan (`npm install`) | 20 | — | | |
| — | Membaca materi | 120 | 14, 19, 20, 21 | | |
| 13 | [Hydration mismatch](starter-lanjutan/latihan/13-hydration/README.md) | 70 | 19 | SSR vs CSR, render deterministik, `useId`, zona waktu eksplisit | 23 |
| 14 | [Batas server/client](starter-lanjutan/latihan/14-batas-server-client/README.md) | 70 | 19 | Server vs Client Component, `'use client'` di daun, `window is not defined` | 24 |
| 15 | [Versi lama setelah deploy](starter-lanjutan/latihan/15-cache-http/README.md) | 75 | 20 | `Cache-Control`, aset ber-hash, `ETag` → `304`, tab Network · **bukti HAR** | 25 |
| 16 | [Cookie yang tidak terkirim](starter-lanjutan/latihan/16-cookie/README.md) | 45 | 20 | `HttpOnly`, `SameSite`, `Secure`, `credentials`, CORS berkredensial | 26 |
| 17 | [Web Vitals](starter-lanjutan/latihan/17-web-vitals/README.md) | 110 | 14 | LCP, CLS, INP; Lighthouse sebelum/sesudah · **bukti Lighthouse** | 27 |
| 18 | [Design system & batas modul](starter-lanjutan/latihan/18-arsitektur/README.md) | 60 | 21 | API publik per fitur, design system, aturan di ESLint, membaca ADR | 28 |
| — | Refleksi & laporan | 30 | — | | |
| | **Total** | **600** | | | |

## Jadwal yang disarankan (mandiri di rumah)
| Hari | Isi | Waktu |
|---|---|---|
| 1 | Persiapan · baca bagian 19 · latihan 13, 14 | ±3 jam 20 menit |
| 2 | Baca bagian 20 · latihan 15, 16 | ±2 jam 40 menit |
| 3 | Baca subbagian Web Vitals (bagian 14) dan bagian 21 · latihan 17, 18 | ±3 jam 20 menit |
| 4 | Lengkapi `REFLEKSI.md` dan Cek mandiri (tanpa AI) · laporan | ±40 menit |
