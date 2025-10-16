# Product Requirement Document (PRD): Landing Page Peternak Muda

## 1. Overview
Landing Page Peternak Muda adalah halaman utama yang memperkenalkan platform Peternak Muda kepada calon pengguna, investor, dan mitra. Halaman ini bertujuan memberikan gambaran jelas tentang visi, misi, dan manfaat platform.

## 2. Target Personas
- Calon Peternak Muda (usia 18-35 tahun)
- Investor
- Mitra Bisnis
- Pemerhati Agrikultur

## 3. Tujuan Bisnis
- Menarik minat dan kepercayaan calon pengguna
- Menjelaskan keunggulan dan manfaat bergabung
- Memudahkan akses informasi dan pendaftaran
- Menampilkan capaian komunitas (CommunityStats)

## 3.1 Objectives (Sinkron dengan team-all.yaml)
- Deliver landing page production-ready menggunakan Next.js, TypeScript, TailwindCSS.
- Pastikan CI/CD otomatis dari build hingga deploy (Vercel) dengan gate test dan coverage.
- Semua task FE dan BE wajib menyertakan unit test dan output yang dapat diuji.
- Dokumentasi arsitektur, API, dan prosedur test jelas, ringkas, dan dapat diikuti tim.

## 4. Key Features
- Hero section dengan tagline dan visual menarik
- Penjelasan singkat tentang platform dan misinya
- Fitur pendaftaran/CTA jelas
- Testimoni pengguna dan mitra
- Statistik pencapaian komunitas
- Kontak dan link ke media sosial
- Integrasi API backend untuk fitur gallery Peternak Muda (BE Agent hanya membuat API gallery pada fase ini)
- Setiap komponen utama harus memiliki unit test untuk memastikan kualitas dan fungsionalitas

## 5. Content Requirements
- Deskripsi platform, visi, dan misi
- Profil singkat tim inti
- Testimoni dan studi kasus singkat
- Statistik (jumlah anggota, proyek, dll)
- Formulir pendaftaran atau link ke halaman registrasi
- Informasi kontak dan media sosial
- Data galeri Peternak Muda yang diambil dari API backend

## 6. Constraints & Assumptions
- Konten mudah dipahami berbagai kalangan
- Desain responsif untuk mobile & desktop
- Data statistik dan testimoni valid
- Integrasi dengan sistem pendaftaran
- Konten dapat diperbarui oleh admin
- API backend dibuat langsung di Next.js oleh BE Agent dengan data hardcode JSON untuk pengembangan awal
- Setiap komponen utama wajib memiliki unit test yang dapat dijalankan secara otomatis

## 7. Document Requirements
- Dokumen harus menggunakan format markdown yang terstruktur dan mudah dibaca.
- Setiap section wajib memiliki heading yang jelas dan isi yang ringkas.
- Sertakan referensi sumber data jika ada (misal: statistik, testimoni).
- Dokumen harus dapat diupdate secara berkala sesuai perkembangan proyek.
- Simpan dokumen di folder `.bmad-core/context/` dengan nama yang konsisten.

## 8. Backend Engineer (BE Agent) & Tugasnya
- BE Agent bertanggung jawab membuat dan mengelola API backend di Next.js untuk mendukung fitur landing page.
- Tugas utama BE Agent:
  - Mendesain dan mengimplementasikan endpoint API untuk data galeri Peternak Muda.
  - Menggunakan data hardcode JSON di folder data untuk pengembangan awal.
  - Menjamin integrasi API dengan frontend berjalan lancar.
  - Mendokumentasikan spesifikasi dan cara penggunaan API.
  - Berkolaborasi dengan tim frontend, QA, dan analyst untuk validasi kebutuhan dan hasil API.

## 9. Unit Test & QA
- Developer Agent wajib membuat unit test untuk setiap komponen utama (Hero, CommunityStatsAbout, Gallery, Contact, Footer).
- Unit test harus dijalankan secara otomatis sebelum proses deploy.

## 10. Outputs yang Diharapkan
- Dokumen PRD yang terupdate dan tersimpan di lokasi yang tepat
- Unit test frontend di `frontend/components/__tests__/` dan app test (`frontend/app/*.test.tsx`)
- Unit test backend hanya untuk route handler di `frontend/app/api/**` dan modul pendukung endpoint
- CI configuration untuk menjalankan test + coverage sebelum deploy
- Dokumentasi cara menjalankan test, coverage, dan interpretasi hasil di `.bmad-core/docs/`
- Frontend components: Hero, CommunityStats, About, Gallery, Contact, Footer
- Backend API endpoints (contoh: `/api/gallery`) beserta spesifikasi dan UT

## 11. Catatan Tambahan
- Pastikan semua anggota tim memahami dan menyetujui PRD ini.
- Lakukan review dan update PRD secara berkala untuk mencerminkan perkembangan proyek.

## 12. Risiko & Mitigasi
- Kemungkinan perubahan kebutuhan bisnis → Lakukan evaluasi rutin dan update PRD jika diperlukan.
- Risiko keterlambatan pengembangan → Monitor progres secara berkala dan sesuaikan jadwal jika diperlukan.
- Path alias gagal di Jest → pastikan `moduleNameMapper` `^@/(.*)$` → `<rootDir>/$1`
- Ketidaksinkronan ekspektasi tim → PRD menyertakan Objectives & Outputs yang tersinkron dengan `agent-teams/team-all.yaml`
