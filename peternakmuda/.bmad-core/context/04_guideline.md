# Panduan UI/UX & Struktur Layout

## Prinsip Desain
- Modern, minimalis, edukatif
- Warna utama: hijau, putih, biru muda
- Typography jelas dan ramah

## Wireframe
- Hero: Judul, tagline, CTA
- About: Penjelasan platform
- Gallery: Foto kegiatan/anggota, data diambil dari API backend (gallery) yang dibuat oleh BE Agent
- Contact: Formulir & info kontak
- Footer: Link sosial & copyright
- CommunityStats: Statistik komunitas yang ditampilkan secara visual dan informatif

## Referensi Visual
- Gunakan ilustrasi agrikultur & peternakan
- Animasi smooth dengan Framer Motion

## Accessibility
- Kontras warna cukup
- Navigasi mudah diakses
- Gunakan semantic HTML (heading, section, nav, footer) dan ARIA seperlunya

## Integrasi Backend
- Data gallery pada section Gallery diambil langsung dari API backend yang diimplementasikan oleh BE Agent menggunakan data hardcode JSON (`/data/gallery.json`)
- Pastikan tampilan gallery responsif dan konsisten dengan guideline warna dan typography
- Kontrak data minimal untuk item gallery: `{ id: number, title: string, image: string, description: string }`

## Unit Test (Kebijakan FE dan catatan QA)
- Cakupan FE:
  - Wajib membuat unit test untuk seluruh kode FE yang relevan UI: folder `app/` (komponen client/server), `components/`, serta `hooks/utils/lib` yang digunakan UI.
  - Pengecualian: file konfigurasi (next.config.js, tailwind/postcss), berkas deklarasi tipe (`*.d.ts`), aset statis.
- Penempatan & Penamaan:
  - Komponen UI: simpan test di `frontend/components/__tests__/` atau berdampingan dengan file sumber.
  - Pola nama: `*.test.ts(x)` atau `*.spec.ts(x)`.
- Apa yang diuji (contoh minimum):
  - Hero: heading/tagline, tombol CTA (role button).
  - About: heading, deskripsi.
  - CommunityStats: heading/statistik, minimal satu item statistik; gunakan `data-testid="stat-item"` bila perlu.
  - Gallery: heading, render item dari API, serta loading dan error state.
  - Contact: heading, elemen form, validasi dasar.
  - Footer: teks legal/copyright, jumlah link.
- Aksesibilitas:
  - Gunakan query berbasis role (getByRole) dan heading level jika memungkinkan.
- Perintah pengujian:
  - Jalankan test: `npm test`
  - Coverage: `npm run test:coverage`
  - Pipeline CI wajib menjalankan test dan coverage sebelum deploy.
- QA:
  - QA tidak menulis/menjalankan unit test. QA memverifikasi ketersediaan dan kelulusan unit test dalam checklist release, serta fokus pada uji fungsional/integrasi.

## Catatan BE (informasi singkat)
- Unit test BE hanya untuk route handler `app/api/**` dan modul pendukung yang dipakai endpoint (validator/helper/service). Penempatan boleh berdampingan (mis. `app/api/gallery/route.test.ts`) atau pada `__tests__/api/`.