# Latihan 17 — Web Vitals: LCP, CLS, INP (110 menit)

**Bagian modul:** 14 (performa, subbagian "Mengukur: Core Web Vitals")
**File yang diubah:** `HalamanDaftar.tsx`, `Banner.tsx`, `FilterKlaim.tsx` (jangan ubah `ringkasan.ts`)
**Cek:** `npm run latihan -- 17` · **Bukti:** `bukti/17-sebelum.json` dan `bukti/17-sesudah.json`

> AI boleh mengerjakan kodenya; di ujian kamu sendirian. Pakai AI untuk mempercepat eksperimen, lalu pastikan kamu
> bisa menjelaskan sendiri **kenapa** perbaikannya benar.

## Konteks
User mengeluh halaman daftar klaim "lambat dan suka loncat". Keluhan seperti ini baru bisa ditindaklanjuti kalau
diterjemahkan ke angka:
- **LCP** (*Largest Contentful Paint*): kapan konten utama terlihat. Baik ≤ 2,5 detik.
- **CLS** (*Cumulative Layout Shift*): seberapa banyak konten bergeser sendiri. Baik ≤ 0,1.
- **INP** (*Interaction to Next Paint*): seberapa cepat layar merespons klik atau ketikan. Baik ≤ 200 ms.

## 1. Ukur dulu, simpan bukti "sebelum" (25 menit)
**Jangan ubah kode dulu.**
1. *Tebak di `REFLEKSI.md`: dari membaca tiga file komponen, metrik mana yang buruk dan karena baris mana?*
2. `npm run build && npm run start` (ukur selalu versi build, bukan `npm run dev`).
3. Buka `http://localhost:3000/latihan/17` di jendela **Incognito**. DevTools → **Lighthouse** → mode
   **Navigation**, device **Mobile**, kategori **Performance** saja → **Analyze page load**.
4. Di laporan: menu ⋮ (kanan atas) → **Save as JSON** → simpan sebagai `starter-lanjutan/bukti/17-sebelum.json`.
   Catat angka LCP dan CLS di `REFLEKSI.md`, lalu lihat bagian **Diagnostics** (misalnya *Avoid large layout shifts*).
5. INP tidak diukur oleh Lighthouse mode Navigation. Buka DevTools → **Performance**, atur **CPU: 6x slowdown**
   (laptop mahasiswa jauh lebih cepat daripada HP murah milik user), lihat **Live metrics**, lalu ketik cepat di kotak
   "Cari klaim". Catat angka INP-nya. Ukur "sesudah" dengan pengaturan CPU yang sama.

## 2. Tugas
1. **LCP:** gambar utama (alt "Kantor klaim asuransi") tidak boleh di-lazy-load dan diunduh dengan prioritas tinggi.
2. **CLS:**
   - Setiap `<img>` punya `width` dan `height`, supaya browser bisa menyediakan ruang sebelum gambar datang.
   - Pengumuman datang ±1 detik setelah halaman tampil. Wadahnya (`role="region"`, `aria-label="Pengumuman"`) harus
     sudah ada sejak awal dengan tinggi minimum, supaya konten di bawahnya tidak terdorong.
3. **INP:** saat mengetik di "Cari klaim", teks yang diketik dan baris "Filter: …" harus tampil dulu. Perhitungan
   berat (`hitungRingkasan`) menyusul belakangan, sehingga ketikan tidak lagi menunggu perhitungan selesai.

## 3. Kriteria selesai
- [ ] `npm run latihan -- 17` → ✅ LULUS (4 test)
- [ ] **Bukti:** ulangi langkah 1.2–1.4 setelah memperbaiki, lalu simpan sebagai `bukti/17-sesudah.json`.
  `npm run cek` memeriksa bahwa kedua laporan berasal dari localhost, laporan "sesudah" lebih baru, dan **CLS membaik**.
- [ ] Angka INP sebelum dan sesudah tercatat di `REFLEKSI.md`

Catatan jujur tentang LCP: angka Lighthouse berfluktuasi ±10–20% antar-run. Di halaman ini, gambar hero sudah ada di
HTML sejak awal, jadi efek `fetchpriority` di lab bisa kecil. Tulis di refleksi: menurutmu, perbaikan apa yang akan
menurunkan LCP secara nyata? (Petunjuk: lihat ukuran file gambarnya di tab Network.)

## 4. Petunjuk
<details><summary>Petunjuk 1</summary>

- `loading="lazy"` cocok untuk gambar **di bawah layar**, tetapi merugikan gambar utama: browser menundanya.
- Tanpa `width`/`height`, browser tidak tahu tinggi gambar sebelum diunduh, sehingga semua konten di bawahnya
  bergeser saat gambar datang.
- Konten yang muncul belakangan harus punya "kursi yang sudah dipesan".
- Ketikan dan hasil perhitungan bisa diberi prioritas berbeda (React 18+).
</details>

<details><summary>Petunjuk 2</summary>

- Hero: `<img … width={1200} height={675} fetchPriority="high" style={{ width: '100%', height: 'auto' }} />`, tanpa `loading="lazy"`.
- Banner: selalu render `<div role="region" aria-label="Pengumuman" style={{ minHeight: 56 }}>{pesan}</div>`.
- Filter: `const qTertunda = useDeferredValue(q)`, lalu `useMemo(() => hitungRingkasan(KLAIM, qTertunda), [qTertunda])`.
  Alternatifnya, simpan filter tertunda di state kedua yang diubah di dalam `startTransition`. Jangan menghitung
  ringkasan di dalam event handler: perhitungannya tetap memblokir ketikan.
</details>

Solusi: dibagikan pengajar setelah batas pengumpulan.

## 5. Cek mandiri ala ujian (tanpa AI, tanpa menjalankan kode)
Tulis jawabanmu di `REFLEKSI.md`.
1. Hasil pengukuran: LCP 4,1 s, CLS 0,32, INP 90 ms. Metrik mana yang paling perlu diperbaiki, dan apa artinya bagi user?
2. Pasangkan perubahan dengan metrik yang paling terpengaruh: (a) menambah `width`/`height` pada gambar,
   (b) memecah perhitungan berat di handler `onChange`, (c) mengecilkan gambar hero dari 440 KB ke 80 KB.
3. Kenapa skor Lighthouse di laptopmu bisa berbeda dari pengalaman user di lapangan? Data apa yang lebih bisa dipercaya?
4. Kenapa `loading="lazy"` bagus untuk gambar di bawah layar, tetapi buruk untuk gambar hero?

## 6. Refleksi
Tulis jawabanmu di `REFLEKSI.md` (bagian latihan ini).
- Apa arti LCP, CLS, dan INP dari sisi user, dan bagaimana membuktikan sebuah optimasi berhasil? *(Cek Pemahaman 27)*
- Apa yang dikerjakan AI, dan bagaimana kamu memverifikasinya?
