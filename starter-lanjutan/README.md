# Starter Latihan Lanjutan — Front End Enterprise yang Andal

Enam latihan (13–18) tentang arsitektur rendering, jaringan & cache, Web Vitals, dan arsitektur skala besar,
memakai **Next.js** (App Router) dengan domain klaim asuransi yang sama seperti latihan 6 jam.
Daftar lengkap dan jadwal: [LATIHAN-LANJUTAN-10-JAM.md](../LATIHAN-LANJUTAN-10-JAM.md).

> **Kebijakan AI:** AI boleh mengerjakan kodenya; di ujian kamu sendirian. Pakai AI untuk mempercepat eksperimen,
> lalu pastikan kamu bisa menjelaskan sendiri **kenapa** perbaikannya benar. Jawab *Cek mandiri* tanpa AI.

## Persiapan (sekali saja, ±20 menit)
Butuh **Node.js 20+**, **Google Chrome**, dan repo tugasmu `fe-enterprise-<NIM>` yang sudah disiapkan di latihan 6 jam.

```bash
# dari folder repo (ReliableFrontEndforEnterpriseApps / fe-enterprise-<NIM>)
git pull upstream main
cd starter-lanjutan
npm install
npm run latihan -- 13      # harus ❌ (belum dikerjakan) — artinya instalasi berhasil
```

### Jika ada masalah
| Gejala | Penyebab & solusi |
|---|---|
| `git pull upstream main` → `'upstream' does not appear to be a git repository` | Remote belum dibuat. Jalankan `git remote add upstream https://github.com/joelianmin/ReliableFrontEndforEnterpriseApps.git`, lalu ulangi. |
| `git pull` meminta pesan merge (editor terbuka) | Normal. Simpan dan tutup editor (di vim: ketik `:wq` lalu Enter). |
| `npm install` gagal `EACCES` / `EPERM` (Windows) | Tutup VS Code dan terminal lain yang membuka folder ini, lalu ulangi. Jangan memakai `sudo`. |
| `npm install` sangat lambat atau `ETIMEDOUT` | Jaringan kampus/kantor mungkin memblokir. Coba jaringan lain atau hotspot. |
| `Unsupported engine` / error sintaks aneh | Versi Node terlalu lama. Cek dengan `node -v`, harus 20 atau lebih baru. |
| `Port 3000 is in use` | Ada `npm run dev`/`start` lain yang masih jalan. Tutup terminalnya atau tekan `Ctrl+C` di sana. |
| Halaman tidak berubah setelah kode diubah (`npm run start`) | Mode `start` memakai hasil build. Jalankan ulang `npm run build && npm run start`, atau pakai `npm run dev`. |
| Latihan 15 tetap menampilkan versi lama walau sudah diperbaiki | Cache setahun dari versi rusak masih tersimpan. DevTools → Application → Storage → **Clear site data**. |

## Cara mengerjakan setiap latihan
1. Buka `latihan/NN-…/README.md`. Tulis **tebakan** di `REFLEKSI.md` **sebelum** mencoba.
2. Buktikan tebakanmu di browser (`npm run dev` → `http://localhost:3000/latihan/NN`) dan DevTools.
3. Kerjakan dengan `npm run latihan -- NN --watch`, lalu cek akhir dengan `npm run latihan -- NN` (✅/❌).
4. Macet lebih dari 10 menit? Buka **Petunjuk 1**, lalu **Petunjuk 2**.
5. Jawab **Cek mandiri ala ujian** dan **Refleksi** di `REFLEKSI.md`, **tanpa AI**.
6. Latihan 15 dan 17 juga meminta **bukti** di folder `bukti/` (langkahnya ada di README latihan).

**Jangan ubah file test** (`*.test.ts`/`*.test.tsx`), `eslint.config.mjs`, atau isi `src/`. File test yang diubah
otomatis membuat latihan itu ❌.

## Cara melaporkan
Dari folder `starter-lanjutan`:
```bash
npm run laporan -- "Nama Lengkap NIM"
git add -A
git commit -m "Laporan latihan lanjutan"
git push
```
Laporan `LAPORAN-LANJUTAN-<nama>.md` berisi status setiap latihan (✅/❌, dicek ulang saat perintah dijalankan),
kolom **Bukti** untuk latihan 15 dan 17, isi `REFLEKSI.md`, dan semua file yang kamu ubah. Latihan yang belum selesai
tetap boleh dikumpulkan. Boleh push berkali-kali; yang dinilai adalah versi terakhir sebelum batas waktu.

## Perintah
| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan di http://localhost:3000 |
| `npm run build` lalu `npm run start` | Versi produksi (untuk mengukur Lighthouse dan cache) |
| `npm run latihan -- NN [--watch]` | Cek satu latihan |
| `npm run cek` | Rekap semua latihan + status bukti |
| `npm run lint` | ESLint (dipakai latihan 18) |
| `npm run laporan -- "Nama NIM"` | Buat file laporan untuk dikumpulkan |

## Struktur
```
app/                 rute Next.js (cangkang; jangan diubah)
latihan/NN-…/        kode latihan, test, dan README — di sinilah kamu bekerja
src/                 domain klaim, data contoh, design system (src/ds)
bukti/               HAR dan laporan Lighthouse (latihan 15, 17)
REFLEKSI.md          tebakan, Cek mandiri, refleksi
```

## Untuk pengajar
Solusi dan kunci Cek mandiri ada di repo private `ReliableFrontEndforEnterpriseAppsSolution` (folder `lanjutan/`).
Dengan repo itu di-clone ke `starter-latihan/solusi`, jalankan `npm run verifikasi` (atau set `SOLUSI_DIR`).
Setelah mengubah isi latihan, jalankan `npm run kunci-test` lalu commit `scripts/test-lock.json` dan `scripts/starter-lock.json`.
