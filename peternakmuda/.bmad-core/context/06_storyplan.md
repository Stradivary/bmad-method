# Sprint Plan & User Stories

## Sprint 1
- Sebagai pengunjung, saya ingin melihat hero section agar tahu tujuan platform
- Sebagai calon anggota, saya ingin mendaftar melalui CTA
- Sebagai investor, saya ingin melihat statistik komunitas (CommunityStats)
- Sebagai pengunjung, saya ingin memahami ringkasan platform di section About

## Sprint 2
- Sebagai pengguna, saya ingin membaca tentang platform lebih detail
- Sebagai mitra, saya ingin menghubungi tim via form kontak
- Sebagai pengunjung, saya ingin melihat galeri foto yang diambil dari API backend (gallery) yang dibuat oleh BE Agent

## Acceptance Criteria
- UI/UX
  - Semua komponen tampil responsif dan konsisten dengan guideline
  - CTA berfungsi dan terhubung ke sistem pendaftaran
  - Gallery section menampilkan data dari API backend tanpa error di console
- FE Unit Tests (mengacu 02_architecture.md)
  - Semua komponen utama (Hero, CommunityStats, About, Gallery, Contact, Footer) memiliki unit test dan lulus
  - Lokasi UT komponen: frontend/components/__tests__/ (atau berdampingan dengan file sumber)
- BE Unit Tests (mengacu 02_architecture.md)
  - Setiap route handler pada app/api/** yang digunakan (minimal /api/gallery) memiliki unit test
  - Untuk /api/gallery: verifikasi status 200, struktur data { id, title, image, description }, serta penanganan error
- CI/CD dan QA
  - Pipeline menjalankan npm test dan npm run test:coverage sebelum deploy
  - QA tidak menulis/menjalankan unit test; QA memverifikasi ketersediaan dan kelulusan UT sebagai bagian checklist release

## Breakdown
- Sprint 1: Setup testing/coverage, Hero, CommunityStats, About, UT FE untuk komponen yang selesai
- Sprint 2: Gallery (integrasi API backend oleh BE Agent), Contact, Footer, UT FE komponen terkait, UT BE untuk /api/gallery