# Latihan 16 — Cookie yang tidak terkirim (45 menit)

**Bagian modul:** 20 (platform web dan jaringan)
**File yang diubah:** `session.ts`, `klien.ts`
**Cek:** `npm run latihan -- 16`

> AI boleh mengerjakan kodenya; di ujian kamu sendirian. Pakai AI untuk mempercepat eksperimen, lalu pastikan kamu
> bisa menjelaskan sendiri **kenapa** perbaikannya benar.

## Konteks
Di produksi, front end ada di `https://app.asuransi.co.id` dan API di `https://api.asuransi.co.id`.
Keduanya **beda origin** (host berbeda), tapi **satu site** (`asuransi.co.id`). Login berhasil, tetapi setiap
request berikutnya dijawab `401 Belum login`. Selain itu, tim keamanan menemukan token sesi bisa dibaca dari JavaScript.

## 1. Tebak dulu, lalu buktikan (10 menit)
1. Baca `session.ts` dan `klien.ts`. *Tulis di `REFLEKSI.md`: sebutkan semua alasan cookie sesi bisa tidak sampai ke
   server, dan apa yang bisa dilakukan penyerang jika token terbaca JavaScript.*
2. Buktikan: `npm run dev` → `http://localhost:3000/latihan/16`. DevTools → **Network**. Klik **1. Masuk**, lalu klik
   request `sesi` → tab **Cookies** / **Headers** (`Set-Cookie`). Ada ikon peringatan kuning? Apa pesannya?
   Lalu klik **2. Ambil klaim saya**.
3. Buka **Application → Cookies → http://localhost:3000**. Cookie `sesi` tersimpan atau tidak?

## 2. Tugas
1. `sessionCookie`: cookie harus **tersimpan**, **tidak bisa dibaca JavaScript**, terkirim ke **semua path**, memakai
   `SameSite=Lax`, dan `Secure` hanya saat HTTPS (`secure: true`).
2. `corsHeaders`: untuk origin di `ORIGIN_DIIZINKAN`, pantulkan origin itu **persis** (bukan `*`), izinkan kredensial,
   dan tambahkan `Vary: Origin`. Untuk origin lain, jangan beri `Access-Control-Allow-Origin`.
3. `ambilKlaimSaya`: request lintas origin harus menyertakan cookie.

## 3. Kriteria selesai
- [ ] `npm run latihan -- 16` → ✅ LULUS (6 test)
- [ ] Di browser: setelah **1. Masuk**, **2. Ambil klaim saya** menghasilkan `200`, dan tombol **3** menampilkan
  `document.cookie` **tanpa** `sesi=` (token tidak terlihat oleh JavaScript; cookie lain dari localhost boleh ada)

## 4. Petunjuk
<details><summary>Petunjuk 1</summary>

Ada tiga lapis, dan ketiganya harus benar:
- **Browser menyimpan cookie?** `SameSite=None` tanpa `Secure` **ditolak** browser.
- **Browser mengirim cookie?** `fetch` lintas origin tidak mengirim cookie kecuali `credentials: 'include'`.
- **Browser mengizinkan JavaScript membaca respons?** Jika request membawa kredensial, `Access-Control-Allow-Origin: *`
  ditolak; origin harus disebut persis dan `Access-Control-Allow-Credentials: true`.
</details>

<details><summary>Petunjuk 2</summary>

```ts
`sesi=${token}; HttpOnly; Path=/; SameSite=Lax${secure ? '; Secure' : ''}`
```
`SameSite=Lax` cukup karena `app.` dan `api.` adalah satu site. `Vary: Origin` memberi tahu cache (CDN) bahwa respons
berbeda untuk setiap origin.
</details>

Solusi: dibagikan pengajar setelah batas pengumpulan.

## 5. Cek mandiri ala ujian (tanpa AI, tanpa menjalankan kode)
Tulis jawabanmu di `REFLEKSI.md`.
1. Apakah `https://app.asuransi.co.id` dan `https://api.asuransi.co.id` satu origin? Satu site? Jelaskan.
2. Diberi `Set-Cookie: sesi=abc; SameSite=None`. Apa yang dilakukan browser modern, dan kenapa?
3. Server mengirim `Access-Control-Allow-Origin: *` dan klien memakai `credentials: 'include'`. Apa yang terjadi?
4. Kenapa `HttpOnly` melindungi dari pencurian token lewat XSS, tetapi tidak melindungi dari CSRF?

## 6. Refleksi
Tulis jawabanmu di `REFLEKSI.md` (bagian latihan ini).
- Sebutkan tiga alasan cookie sesi tidak sampai ke server, dan cara memeriksanya di DevTools. *(Cek Pemahaman 26)*
- Apa yang dikerjakan AI, dan bagaimana kamu memverifikasinya?
