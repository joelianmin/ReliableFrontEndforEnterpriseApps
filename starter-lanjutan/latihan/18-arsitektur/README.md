# Latihan 18 — Design system & batas modul (60 menit)

**Bagian modul:** 21 (arsitektur front end skala besar)
**File yang diubah:** `fitur/klaim/RingkasanKlaim.tsx` (jangan ubah `fitur/pembayaran/`, `src/ds/`, atau `eslint.config.mjs`)
**Cek:** `npm run latihan -- 18` · juga bisa `npm run lint`

> AI boleh mengerjakan kodenya; di ujian kamu sendirian. Pakai AI untuk mempercepat eksperimen, lalu pastikan kamu
> bisa menjelaskan sendiri **kenapa** perbaikannya benar.

## Konteks
Di tim besar, kode yang "jalan" belum tentu boleh masuk. Aplikasi ini dibagi per **fitur** yang dimiliki tim berbeda,
dan ada **design system** (`src/ds`) yang dipakai semua tim. Aturannya tercatat di sebuah **ADR**
(*Architecture Decision Record*) dan ditegakkan otomatis oleh ESLint. Sebagai junior, tugasmu bukan merancang aturan
itu, melainkan **memahami alasannya dan bekerja di dalamnya**.

## 1. Tebak dulu, lalu baca (20 menit)
1. Baca `fitur/klaim/RingkasanKlaim.tsx`. *Tulis di `REFLEKSI.md`: komponen ini jalan dan angkanya benar. Menurutmu,
   apa yang bisa salah dengan kode ini enam bulan lagi?*
2. Baca `adr/0001-batas-fitur.md`. Jawab di `REFLEKSI.md`: **masalah apa yang dicegah aturan ini?**
3. Jalankan `npm run lint`. Cocokkan setiap error dengan bagian ADR yang melatarbelakanginya.

## 2. Tugas
Perbaiki `RingkasanKlaim.tsx` supaya mematuhi ADR 0001:
1. Jangan impor `../pembayaran/internal/...`. Pakai API publik fitur pembayaran (`../pembayaran`).
2. Ganti `<button>` buatan sendiri dengan `Tombol` dari `@/ds`.
3. Tampilan dan angkanya tetap sama (`Sisa pembayaran: Rp 100.000.000`).

## 3. Kriteria selesai
- [ ] `npm run latihan -- 18` → ✅ LULUS (3 test)
- [ ] `npm run lint` tanpa error

## 4. Petunjuk
<details><summary>Petunjuk 1</summary>

Buka `fitur/pembayaran/index.ts`. Fungsi apa yang disediakan untuk fitur lain? Fungsi itu sudah menggabungkan
`kurangiRupiah` dan `formatRupiah`, sehingga kamu tidak perlu tahu cara kerjanya di dalam.
</details>

<details><summary>Petunjuk 2</summary>

```tsx
import { Lencana, Tombol } from '@/ds';
import { sisaPembayaran } from '../pembayaran';
// …
<p>Sisa pembayaran: {sisaPembayaran(claim.settlementAmount, sudahDibayar)}</p>
<Tombol>Ajukan pembayaran</Tombol>
```
</details>

Solusi: dibagikan pengajar setelah batas pengumpulan.

## 5. Cek mandiri ala ujian (tanpa AI, tanpa menjalankan kode)
Tulis jawabanmu di `REFLEKSI.md`.
1. Tim Pembayaran mengubah nama fungsi di `internal/hitung.ts`. Fitur mana yang rusak jika semua tim mematuhi ADR 0001?
   Dan jika tidak?
2. Kenapa aturan arsitektur sebaiknya ditegakkan ESLint di CI, bukan hanya diingatkan saat code review?
3. Sebutkan dua keuntungan memakai `Tombol` dari design system dibanding membuat `<button>` sendiri, dari sisi
   aksesibilitas dan perawatan.
4. Dalam ADR 0001, kenapa monorepo dengan paket terpisah **ditolak**? Apa artinya "keputusan arsitektur adalah
   *trade-off*"?

## 6. Refleksi
Tulis jawabanmu di `REFLEKSI.md` (bagian latihan ini).
- Kenapa fitur hanya boleh saling memakai lewat API publiknya, dan apa peran ADR? *(Cek Pemahaman 28)*
- Apa yang dikerjakan AI, dan bagaimana kamu memverifikasinya?
