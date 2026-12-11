# Latihan 14 — Batas server/client (70 menit)

**Bagian modul:** 19 (arsitektur rendering)
**File yang diubah:** `HalamanKlaim.tsx`, `TombolSetujui.tsx`, `PanelRingkas.tsx` (jangan ubah `db.ts`)
**Cek:** `npm run latihan -- 14`

> AI boleh mengerjakan kodenya; di ujian kamu sendirian. Pakai AI untuk mempercepat eksperimen, lalu pastikan kamu
> bisa menjelaskan sendiri **kenapa** perbaikannya benar.

## Konteks
Di App Router Next.js, setiap komponen adalah **Server Component** kecuali file-nya diawali `'use client'`.
Server Component hanya berjalan di server: boleh membaca database dan rahasia, dan kodenya **tidak** dikirim ke browser.
`'use client'` adalah **batas**: file itu, dan semua yang diimpornya, ikut dikirim ke browser sebagai JavaScript.

Seorang developer menaruh `'use client'` di atas `HalamanKlaim.tsx` supaya tombol "Setujui" bisa diklik. Halamannya
jalan, tapi ada dua masalah.

## 1. Tebak dulu, lalu buktikan (15 menit)
1. Baca keempat file. *Tulis di `REFLEKSI.md`: setelah `'use client'` ditaruh di `HalamanKlaim.tsx`, file mana saja
   yang ikut terkirim ke browser? Apa akibatnya bagi isi `db.ts`?*
2. Buktikan kebocoran: `npm run build && npm run start` → buka `http://localhost:3000/latihan/14`. DevTools →
   **Sources** → tekan `Ctrl/Cmd + Shift + F`, cari kata `RAHASIA`.
   Jika halamannya error sehingga Sources kosong, cari langsung di bundle browser hasil build (semua OS):
   ```bash
   node -e "const fs=require('fs'),p=require('path');const w=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?w(p.join(d,e.name)):[p.join(d,e.name)]);console.log(w('.next/static').filter(f=>fs.readFileSync(f,'utf8').includes('RAHASIA')))"
   ```
   Daftar file yang muncul adalah JavaScript yang dikirim ke browser setiap user. `[]` berarti aman.
3. Buktikan error kedua: `npm run dev` → buka halaman yang sama, lalu lihat terminal tempat `npm run dev` berjalan.
   *Kenapa `window` tidak ada?*

## 2. Tugas
1. `HalamanKlaim.tsx` menjadi Server Component (tanpa `'use client'`). Ia boleh memakai `db.ts`, tapi **hanya** data
   yang perlu tampil yang diteruskan ke komponen lain.
2. Bagian interaktif (state "disetujui" dan `onClick`) dipindah ke `TombolSetujui.tsx`, yang menjadi satu-satunya
   Client Component: batasnya ada di **daun** pohon komponen, bukan di akarnya.
3. `PanelRingkas.tsx` harus bisa dirender di server, tanpa membaca `window` saat render.

## 3. Kriteria selesai
- [ ] `npm run latihan -- 14` → ✅ LULUS (5 test)
- [ ] Setelah `npm run build && npm run start`, pencarian `RAHASIA` di Sources tidak menemukan apa pun (atau perintah di langkah 1.2 menampilkan `[]`)

## 4. Petunjuk
<details><summary>Petunjuk 1</summary>

Server Component tidak boleh memakai `useState`, `useEffect`, atau `onClick`, karena tidak ada browser di server.
Jadi bukan seluruh halaman yang perlu `'use client'`, hanya komponen yang benar-benar interaktif.
Fungsi seperti `onSetujui` tidak bisa dikirim dari Server Component ke Client Component sebagai prop, jadi state
dan handler-nya harus tinggal di dalam `TombolSetujui`.
</details>

<details><summary>Petunjuk 2</summary>

- `TombolSetujui.tsx`: tambahkan `'use client'`, pindahkan `useState(false)` dan `onClick` ke dalamnya; hapus props-nya.
- `HalamanKlaim.tsx`: hapus `'use client'` dan `useState`; render `<TombolSetujui />`.
- `PanelRingkas.tsx`: tampilkan kedua versi teks lalu sembunyikan salah satunya dengan media query CSS. Atau, jika
  benar-benar perlu nilai dari `window`, simpan di state dan isi di `useEffect`.
</details>

Solusi: dibagikan pengajar setelah batas pengumpulan.

## 5. Cek mandiri ala ujian (tanpa AI, tanpa menjalankan kode)
Tulis jawabanmu di `REFLEKSI.md`.
1. Diberi pohon `Page → DaftarKlaim → BarisKlaim → TombolHapus`, dan hanya `TombolHapus` yang punya `onClick`.
   Di file mana `'use client'` seharusnya ditaruh? Apa akibatnya jika ditaruh di `Page`?
2. Sebuah Server Component meneruskan `user` lengkap (termasuk `passwordHash`) sebagai prop ke Client Component yang
   hanya menampilkan nama. Apa masalahnya?
3. Kenapa `window.innerWidth` di badan komponen menimbulkan error saat SSR, padahal jalan normal di SPA Vite?

## 6. Refleksi
Tulis jawabanmu di `REFLEKSI.md` (bagian latihan ini).
- Di mana sebaiknya batas `'use client'` ditaruh, dan kenapa? *(Cek Pemahaman 24)*
- Apa yang dikerjakan AI, dan bagaimana kamu memverifikasinya?
