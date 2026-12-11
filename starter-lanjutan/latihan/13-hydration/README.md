# Latihan 13 — Hydration mismatch (70 menit)

**Bagian modul:** 19 (arsitektur rendering)
**File yang diubah:** `KartuKlaim.tsx`
**Cek:** `npm run latihan -- 13`

> AI boleh mengerjakan kodenya; di ujian kamu sendirian. Pakai AI untuk mempercepat eksperimen, lalu pastikan kamu
> bisa menjelaskan sendiri **kenapa** perbaikannya benar.

## Konteks
Di Next.js, komponen dirender **dua kali**: sekali di server (menjadi HTML), lalu sekali lagi di browser saat
*hydration*, yaitu saat React "menempelkan" dirinya ke HTML itu. Jika hasil kedua render berbeda, React melapor
*hydration mismatch*. Jika **teks** berbeda, React membuang HTML server di bagian itu dan merender ulang, sehingga user
melihat kedipan. Jika **atribut** berbeda (misalnya `id`), React hanya memberi peringatan dan tidak memperbaikinya, sehingga
`<label htmlFor>` bisa diam-diam menunjuk id yang salah.

## 1. Tebak dulu, lalu buktikan (15 menit)
1. Baca `KartuKlaim.tsx`. *Tulis di `REFLEKSI.md`: baris mana yang hasilnya bisa berbeda antara server dan browser, dan kenapa?*
2. *Tebak juga: apa isi **View Page Source** halaman `/latihan/13`, dan apa bedanya dengan halaman SPA di
   `starter-latihan` (`/latihan/06`)?*
3. Buktikan: `npm run dev` → buka `http://localhost:3000/latihan/13`. Buka DevTools → Console, muat ulang. Lalu
   klik kanan → **View Page Source** dan bandingkan teks "Diperbarui" di source dengan yang tampil di layar.

## 2. Tugas
Perbaiki `KartuKlaim.tsx` sampai server dan browser menghasilkan HTML yang **sama persis**:
1. Waktu "Diperbarui" berasal dari data (`claim.updatedAt`), bukan jam saat render. Tampilkan dalam zona waktu
   **Asia/Jakarta** dengan format `id-ID`, misalnya `1 Des 2026, 10.15`.
2. Id yang menghubungkan label dan textarea harus sama di server dan browser.
3. Nomor polis tidak boleh bergantung pada `typeof window` saat render. Urusan lebar layar diserahkan ke CSS.

## 3. Kriteria selesai
- [ ] `npm run latihan -- 13` → ✅ LULUS (4 test)
- [ ] Console di browser bersih dari pesan *hydration* setelah muat ulang

## 4. Petunjuk
<details><summary>Petunjuk 1</summary>

Ada tiga sumber perbedaan: **waktu** (`new Date()` dibaca dua kali pada detik yang berbeda, dan server bisa punya
zona waktu yang berbeda dari browser), **keacakan** (`Math.random()`), dan **lingkungan** (`window` tidak ada di server).
Apa pun yang berbeda antara dua lingkungan atau dua waktu tidak boleh ikut menentukan render pertama.
</details>

<details><summary>Petunjuk 2</summary>

- Waktu: `new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta' }).format(new Date(claim.updatedAt))`
- Id: hook `useId()` dari React.
- Lebar layar: tampilkan nomor polis lengkap, lalu biarkan CSS (`overflow-wrap: anywhere`) yang mengatur tampilannya.
  Jika benar-benar butuh nilai dari `window`, baca di `useEffect` (berjalan **setelah** hydration).
</details>

Solusi: dibagikan pengajar setelah batas pengumpulan.

## 5. Cek mandiri ala ujian (tanpa AI, tanpa menjalankan kode)
Tulis jawabanmu di `REFLEKSI.md`.
1. Komponen menampilkan `{new Date().getFullYear()}` di footer. Apakah ini bisa menyebabkan hydration mismatch?
   Kapan tepatnya?
2. `<p>{items.length > 0 ? 'Ada data' : 'Kosong'}</p>`, dengan `items` diambil dari `localStorage` saat render.
   Apa yang terjadi saat SSR, dan bagaimana memperbaikinya?
3. Sebutkan dua perbedaan isi **View Page Source** antara halaman SSR dan halaman SPA (CSR).
4. Kenapa `useEffect` aman untuk membaca `window`, sedangkan badan komponen tidak?

## 6. Refleksi
Tulis jawabanmu di `REFLEKSI.md` (bagian latihan ini).
- Kenapa hasil render pertama di browser harus sama dengan HTML dari server? *(Cek Pemahaman 23)*
- Apa yang dikerjakan AI, dan bagaimana kamu memverifikasinya?
