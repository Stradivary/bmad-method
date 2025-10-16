# Dokumentasi Task: Unit Test Komponen Utama Frontend

## Tujuan
Mendokumentasikan proses pembuatan dan validasi unit test untuk seluruh komponen frontend (terutama komponen utama: Hero, About, Gallery, Contact, Footer, CommunityStats) serta file App (layout.tsx, page.tsx), agar kualitas dan fungsionalitas aplikasi terjaga sebelum proses deploy.

## Ruang Lingkup
- Cakupan FE: app (komponen/halaman), components, hooks, utils/lib yang dipakai UI.
- Pengecualian: file konfigurasi (next.config.js, tailwind/postcss), berkas deklarasi tipe (*.d.ts), aset statis.
- Lokasi:
  - Komponen: frontend/components/__tests__/
  - App files: frontend/app/layout.test.tsx dan frontend/app/page.test.tsx (atau berdampingan)

## Setup Testing Environment
- Pastikan Jest, React Testing Library, dan jest-dom terpasang.
- Gunakan setupTests.js untuk inisialisasi matcher dan mock global yang diperlukan.
- Konfigurasi alias path untuk import (@/*) pada Jest (moduleNameMapper).
- Jalankan test dalam environment jsdom secara global, dapat override per file bila diperlukan.

## Pembuatan Unit Test
- Komponen utama (di components/__tests__/):
  - Hero: verifikasi render judul dan tombol CTA.
  - About: verifikasi render heading dan deskripsi.
  - Gallery: verifikasi render heading, data dari API (mock fetch/data), serta loading dan error state.
  - Contact: verifikasi render heading dan elemen form.
  - Footer: verifikasi render teks legal dan link sosial.
  - CommunityStats: verifikasi render heading/statistik dan minimal satu item statistik.
- App files (di app/):
  - layout.tsx: verifikasi children dirender; mock next/font bila digunakan.
  - page.tsx: verifikasi halaman dapat dirender tanpa crash; mock framer-motion dan next/navigation bila digunakan.

## Mock yang Disarankan
- framer-motion: mock komponen motion dan AnimatePresence agar test stabil.
- next/font: mock loader font (mis. Inter) agar tidak memuat modul font asli.
- next/navigation: mock useRouter/usePathname/useSearchParams jika dipakai oleh page/komponen.
- fetch/data: untuk Gallery, gunakan mock fetch atau mock module data (mis. @/data/gallery.json) agar hasil deterministik.

## Validasi Props dan Output
- Pastikan setiap komponen menerima props dengan benar.
- Output yang dirender konsisten dengan desain dan guideline UI/UX.
- Gunakan query berbasis role/heading untuk mendukung aksesibilitas.

## Menjalankan Unit Test
- Test: npm test
- Coverage: npm run test:coverage
- Disarankan menjalankan di CI sebagai gate sebelum deploy.

## Hasil Output
- Berkas unit test untuk setiap komponen utama (frontend/components/__tests__/).
- Berkas unit test untuk app/layout.tsx dan app/page.tsx.
- Laporan hasil test dan coverage yang lulus di pipeline.

## Acceptance Criteria
- Setiap komponen utama memiliki unit test dan lulus tanpa error.
- Tersedia dan lulus unit test untuk frontend/app/layout.tsx dan frontend/app/page.tsx.
- Mock diterapkan seperlunya (framer-motion, next/font, next/navigation, data/fetch) agar test stabil.
- Unit test dijalankan otomatis sebelum proses deploy dan tercakup dalam laporan coverage.
- Pengujian mencakup render, props handling, dan output sesuai guideline UI/UX.