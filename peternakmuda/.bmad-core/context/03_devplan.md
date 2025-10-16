# Rencana Pengembangan

## Modul Utama
- Setup Next.js & Tailwind
- Hero Section
- CommunityStats
- About Section
- Gallery Section
- Contact Section
- Footer

## Tugas Pengembangan
1. Inisialisasi proyek & konfigurasi (Next.js 15, TypeScript, TailwindCSS).
2. Konfigurasi testing (Jest, React Testing Library, jest-dom, babel-jest) dan script coverage.
3. Implementasi komponen utama (Hero, CommunityStats, About, Gallery, Contact, Footer).
4. Integrasi Framer Motion untuk animasi yang diperlukan.
5. Integrasi workflow BMAD untuk build, test, dan deploy (Vercel).
6. Backend Engineer (BE Agent): Implementasi API Gallery (GET /api/gallery) membaca data dari `/data/gallery.json`, dokumentasi endpoint, dan unit test untuk route beserta modul pendukungnya.
7. Developer (FE): Membuat unit test untuk seluruh kode FE yang relevan (komponen, halaman di `app`, hooks, utils/lib yang dipakai UI). Minimal semua komponen utama memiliki UT di `/components/__tests__/`.
8. Pastikan test dan coverage berjalan di CI sebelum deploy.

## Cakupan Unit Test
- Frontend (FE)
  - Wajib UT untuk seluruh kode FE yang relevan: `app/` (komponen client/server), `components/`, serta `hooks/utils/lib` yang digunakan UI.
  - Pengecualian: file konfigurasi (next.config.js, tailwind/postcss), berkas deklarasi tipe (*.d.ts), dan asset.
  - Lokasi UT:
    - Komponen utama: `frontend/components/__tests__/`
    - Kode lain (app/hooks/utils): boleh berdampingan (*.test.ts/tsx) atau di folder `__tests__` terpusat.
- Backend (BE)
  - Wajib UT untuk route handler di `app/api/**` dan modul pendukung yang langsung dipanggil endpoint (helper/validator/service).
  - Pengecualian: skrip deploy, konfigurasi, dan utilitas yang tidak digunakan endpoint.
  - Lokasi UT:
    - Berdampingan: `app/api/<route>/route.test.ts`
    - Atau di folder khusus: `frontend/__tests__/api/`

## Perintah Pengujian
- Menjalankan test: `npm test`
- Coverage: `npm run test:coverage`
- Opsional (bersihkan cache): `npx jest --clearCache`

## Estimasi Waktu
- Setup: 1 hari
- Komponen: 3 hari
- QA & Deploy: 1 hari
- API Gallery (BE): 1 hari
- Unit test (FE + BE): 1–2 hari

## Pembagian Tugas
- Developer (FE): Implementasi UI, integrasi API Gallery, dan UT untuk seluruh kode FE relevan (wajib untuk semua komponen utama).
- Backend Engineer (BE): Implementasi endpoint `/api/gallery`, UT untuk route dan modul pendukung, serta dokumentasi API.
- UX: Review desain dan konsistensi UI.
- QA: Validasi fungsional & integrasi (acceptance). QA tidak menulis/menjalankan unit test, hanya memverifikasi ketersediaan dan kelulusannya dalam checklist release.

## Acceptance Criteria
- Semua file dan komponen yang berhubungan dengan ui sperti (Hero, CommunityStats, About, Gallery, Contact, Footer) memiliki UT yang lulus.
- Kode FE relevan (app/hooks/utils/lib yang dipakai UI) memiliki UT memadai.
- Endpoint `/api/gallery` memiliki UT: status 200, schema data benar (id, title, image, description), dan penanganan error.
- `npm run test:coverage` menghasilkan laporan coverage dan dijalankan otomatis di CI sebelum deploy.
- Tidak ada error konsol pada halaman Gallery saat integrasi API.
- Dokumentasi cara menjalankan test & membaca hasil tersedia di `.bmad-core/docs/`.