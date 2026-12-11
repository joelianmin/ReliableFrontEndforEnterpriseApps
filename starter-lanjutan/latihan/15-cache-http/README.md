# Latihan 15 — "Versi lama setelah deploy" (75 menit)

**Bagian modul:** 20 (platform web dan jaringan)
**File yang diubah:** `cache.ts` (`versi.ts` hanya diubah untuk mensimulasikan deploy)
**Cek:** `npm run latihan -- 15` · **Bukti:** `bukti/15.har`

> AI boleh mengerjakan kodenya; di ujian kamu sendirian. Pakai AI untuk mempercepat eksperimen, lalu pastikan kamu
> bisa menjelaskan sendiri **kenapa** perbaikannya benar.

## Konteks
Tim baru saja deploy perbaikan bug. Sebagian user melapor "masih error", padahal server sudah memakai versi baru.
Penyebabnya bukan kodenya, melainkan **header cache**: browser diberi izin menyimpan sesuatu yang seharusnya selalu
dicek ulang.

Aplikasi kecil di `/latihan/15` meniru hasil build sungguhan: satu `index.html` yang merujuk aset `app.<hash>.js`,
dan aset itu mengambil data dari `/api/claims/c-1`.

## 1. Tebak dulu, lalu buktikan (20 menit)
1. Baca `cache.ts`. *Tulis di `REFLEKSI.md`: setelah deploy (hash di `versi.ts` berubah), apa yang dilihat user yang
   pernah membuka halaman ini? Dan berapa kali data klaim diunduh ulang walau tidak berubah?*
2. Buktikan:
   1. `npm run dev`, lalu buka `http://localhost:3000/latihan/15` dengan **mengetik URL lalu Enter**. DevTools →
      **Network**, dan pastikan **Disable cache tidak dicentang**.
   2. "Deploy": ubah hash di `versi.ts` menjadi `b7e210`, lalu simpan.
   3. Buka **tab baru**, ketik URL tadi lalu Enter. Jangan memakai tombol reload, dan jangan mengetik ulang di tab yang
      sama, karena keduanya membuat browser mengecek ulang ke server. Versi mana yang tampil? Klik request
      `latihan/15` di Network dan lihat kolom **Size**: `(disk cache)`?
   4. Lihat juga request `c-1`: statusnya selalu 200, dan ukurannya penuh setiap kali.

## 2. Tugas
Perbaiki `cache.ts`:
1. **Dokumen HTML** (`/latihan/15`) boleh disimpan browser, tetapi **wajib dicek ulang ke server setiap kali**.
2. **Aset ber-hash** (`app.<hash>.js`) boleh disimpan setahun dan ditandai tidak akan pernah berubah, karena deploy
   baru selalu menghasilkan nama file baru.
3. **API klaim** mengirim `ETag` yang berubah saat versi klaim berubah. Jika browser mengirim `If-None-Match` yang
   sama, jawab `304 Not Modified` tanpa body. Respons API boleh disimpan, tapi wajib dicek ulang.

## 3. Kriteria selesai
- [ ] `npm run latihan -- 15` → ✅ LULUS (6 test)
- [ ] **Bukti** `bukti/15.har`, berisi dokumen `/latihan/15` dengan `Cache-Control: no-cache` dan request
  `/api/claims/c-1` berstatus **304**. Cara membuatnya:
  1. Bersihkan cache lama dulu: DevTools → **Application** → **Storage** → **Clear site data**. Cache setahun dari
     versi rusak masih tersimpan di browsermu!
  2. `npm run dev`, buka `http://localhost:3000/latihan/15`, lalu muat ulang dua kali. Request `c-1` sekarang **304**.
  3. Network → ikon **Export HAR** (panah ke bawah) → simpan sebagai `starter-lanjutan/bukti/15.har`.
  4. `npm run cek` menampilkan status bukti ini.

## 4. Petunjuk
<details><summary>Petunjuk 1</summary>

`max-age=31536000` pada HTML berarti "pakai salinan ini setahun tanpa bertanya", sehingga HTML lama terus merujuk
`app.<hash-lama>.js`. Sebaliknya, `no-store` pada aset ber-hash membuang kesempatan cache yang paling aman.
Untuk API, `no-store` membuat browser selalu mengunduh ulang, padahal bisa cukup bertanya "masih sama?".
</details>

<details><summary>Petunjuk 2</summary>

- Kenali aset ber-hash dengan pola nama, misalnya `/\.[0-9a-f]{6,}\.(js|css)$/` → `public, max-age=31536000, immutable`.
- Selain itu (dokumen) → `no-cache`. Catatan: `no-cache` **bukan** "jangan simpan", melainkan "simpan, tapi cek ulang dulu".
- ETag: `"<id>-<version>"`. Jika `req.headers.get('If-None-Match') === etag` → `new Response(null, { status: 304, headers })`.
</details>

Solusi: dibagikan pengajar setelah batas pengumpulan.

## 5. Cek mandiri ala ujian (tanpa AI, tanpa menjalankan kode)
Tulis jawabanmu di `REFLEKSI.md`.
1. Apa beda `no-cache` dan `no-store`? Beri satu contoh yang tepat untuk masing-masing.
2. Header `index.html` adalah `Cache-Control: public, max-age=86400`. Deploy dilakukan pukul 10.00. Sampai kapan
   paling lama seorang user bisa melihat versi lama?
3. Diberi urutan: request 1 → `200` + `ETag: "c-1-7"`; request 2 → `If-None-Match: "c-1-7"`. Apa jawaban server jika
   klaim tidak berubah? Dan jika versi klaim menjadi 8?
4. Kenapa aset `app.3f9a1c.js` aman di-cache setahun, sedangkan `app.js` (tanpa hash) tidak?

## 6. Refleksi
Tulis jawabanmu di `REFLEKSI.md` (bagian latihan ini).
- Kenapa user masih bisa melihat versi lama setelah deploy, dan header apa yang mencegahnya? *(Cek Pemahaman 25)*
- Apa yang dikerjakan AI, dan bagaimana kamu memverifikasinya?
