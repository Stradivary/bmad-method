# Tasks: Development Plan Peternak Muda Landing Page

## 1. Setup & Konfigurasi Proyek
- Inisialisasi proyek Next.js 15 dengan TypeScript.
- Integrasi TailwindCSS dan Framer Motion.
- Setup struktur folder: app, components, styles, public, data.
- Konfigurasi testing:
  - Pasang Jest, React Testing Library, jest-dom.
  - Gunakan next/jest atau babel-jest (preset: next/babel).
  - Buat setupTests.js untuk matcher dan mock global (framer-motion, next/font, next/navigation bila perlu).
  - Mapping alias Jest: ^@/(.*)$ → <rootDir>/$1.
  - Atur collectCoverageFrom untuk components/** dan app/**, exclude berkas test dan .next/.
  - Tambah scripts: test dan test:coverage.

## 2. Implementasi Komponen Utama & UI/UX
- Hero Section: Buat komponen hero dengan judul, tagline, CTA, dan ilustrasi agrikultur.
- About Section: Buat komponen tentang platform yang informatif dan edukatif.
- Gallery Section: Buat komponen galeri foto komunitas dengan layout grid dan ilustrasi.
  - Integrasi Gallery dengan API backend yang dibuat oleh BE Agent, data diambil dari file JSON di folder /data.
- Contact Section: Buat form kontak yang mudah diakses dan info kontak.
- Footer: Buat komponen footer dengan link sosial dan copyright.
- CommunityStats: Tampilkan statistik komunitas secara ringkas dan visual.
- Terapkan warna utama (hijau, putih, biru muda) dan typography ramah di semua komponen.
- Unit test FE untuk setiap komponen utama disiapkan di components/__tests__.

## 3. Integrasi Animasi & Interaktivitas
- Tambahkan animasi smooth pada hero dan gallery menggunakan Framer Motion.
- Pastikan transisi antar section smooth dan tidak mengganggu aksesibilitas.
- Siapkan mock framer-motion untuk lingkungan test agar UT stabil.

## 4. Setup QA Otomatis & Accessibility
- Konfigurasi Jest untuk unit test komponen dan file app (layout.tsx, page.tsx).
- Buat test case untuk setiap komponen utama.
- Buat UT untuk app/layout.tsx (render children, mock next/font bila digunakan) dan app/page.tsx (render tanpa crash, mock framer-motion/next/navigation bila diperlukan).
- Pastikan kontras warna cukup dan navigasi mudah diakses oleh semua pengguna.

## 5. Review, Validasi & Iterasi
- Lakukan review desain dan layout di seluruh halaman.
- Pastikan semua prinsip dan guideline UI/UX telah diterapkan.
- Update komponen dan konten sesuai masukan dan hasil QA.
- Validasi integrasi API backend untuk Gallery bersama BE Agent dan QA.

## 6. Integrasi Workflow BMAD & Deployment
- Pastikan workflow otomatis BMAD aktif untuk build, test (termasuk coverage), dan deploy.
- CI menjalankan npm test dan npm run test:coverage sebagai gate sebelum deploy.
- Deploy ke Vercel setelah QA dan review UI/UX lulus.

## 7. Backend Engineer (BE Agent) Tasks
- Membuat API backend di Next.js untuk fitur gallery menggunakan data hardcode JSON di folder `/data/gallery.json`.
- Menulis unit test untuk route handler `app/api/gallery/route.ts` (letak disarankan: `app/api/gallery/route.test.ts`), memock `@/data/gallery.json` atau `next/server` bila diperlukan.
- Mendokumentasikan endpoint dan response API gallery.
- Berkolaborasi dengan tim frontend untuk integrasi dan validasi data gallery.
- Melakukan update dan perbaikan API sesuai kebutuhan pengembangan dan hasil QA.

## 8. Frontend (FE) Unit Test Scope
- Cakupan: seluruh kode FE relevan UI (app/, components/, hooks/, utils/lib yang dipakai UI).
- Penempatan:
  - Komponen: `frontend/components/__tests__/`
  - File app: `frontend/app/layout.test.tsx` dan `frontend/app/page.test.tsx` (atau berdampingan)
- Mock yang disarankan untuk test: framer-motion, next/font, next/navigation, dan sumber data/fetch untuk Gallery.

## Acceptance Criteria
- Desain dan layout sesuai prinsip dan wireframe; responsif mobile-first; tidak ada error di console.
- Gallery section berhasil fetch dan render data dari API backend.
- Endpoint `/api/gallery` mengirim data sesuai spesifikasi: 200 JSON array berisi item `{ id, title, image, description }`.
- FE Unit Tests:
  - Semua komponen utama (Hero, CommunityStats, About, Gallery, Contact, Footer) memiliki UT yang lulus.
  - Tersedia dan lulus UT untuk `app/layout.tsx` (render children, mock font bila perlu) dan `app/page.tsx` (render tanpa crash, mock framer-motion/next/navigation bila perlu).
  - Cakupan mencakup app/, components/, hooks/, utils/lib yang digunakan UI (pengecualian: konfigurasi, *.d.ts, aset).
- BE Unit Tests:
  - Route handler `app/api/gallery/route.ts` memiliki UT sukses (status 200, header JSON, skema item valid).
  - Modul pendukung yang dipakai endpoint diuji seperlunya.
- CI/CD:
  - Pipeline menjalankan `npm test` dan `npm run test:coverage` sebagai gate sebelum deploy; laporan coverage tersedia sebagai artefak.
- Dokumentasi:
  - Tersedia panduan menjalankan test dan membaca hasil di `.bmad-core/docs/` (FE dan BE).