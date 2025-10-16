# Product Requirement Document (PRD): Landing Page Peternak Muda

## 1. Overview
Landing Page Peternak Muda adalah halaman utama yang memperkenalkan platform Peternak Muda kepada calon pengguna, investor, dan mitra. Halaman ini bertujuan memberikan gambaran jelas tentang visi, misi, dan manfaat platform.

## 2. Target Personas
- Calon Peternak Muda (usia 18-35 tahun)
- Investor
- Mitra Bisnis
- Pemerhati Agrikultur

## 3. Goals & Value Proposition
- Menarik minat dan kepercayaan calon pengguna
- Menjelaskan keunggulan dan manfaat bergabung
- Memudahkan akses informasi dan pendaftaran
- Menampilkan testimoni dan pencapaian komunitas

## 4. Key Features
- Hero section dengan tagline dan visual menarik
- Penjelasan singkat tentang platform dan misinya
- Fitur pendaftaran/CTA jelas
- Testimoni pengguna dan mitra
- Statistik pencapaian komunitas (CommunityStats)
- Integrasi API backend untuk fitur gallery Peternak Muda
- Setiap pengembangan wajib disertai unit test sesuai ketentuan cakupan FE dan BE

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
- Semua tugas pengembangan wajib menyertakan unit test sebagai bagian dari deliverable dan akan dijalankan otomatis sebelum deploy.
- Frontend (FE):
  - Cakupan unit test untuk seluruh kode FE di folder frontend: app, components, hooks, utils, lib, dan modul FE lain yang digunakan UI.
  - Pengecualian: file konfigurasi dan deklarasi tipe (mis. next.config.js, tailwind.config.js, postcss.config.js, jest/babel config, *.d.ts).
  - Penempatan file test: boleh berdampingan dengan file sumber atau di dalam folder __tests__.
  - Pola nama file test yang disarankan: *.test.ts, *.test.tsx, *.spec.ts, *.spec.tsx.
- Backend (BE):
  - Cakupan unit test hanya untuk route handler di app/api/** dan file pendukung BE yang langsung digunakan oleh endpoint (mis. validator, helper, service).
  - Tidak perlu unit test untuk script deploy, konfigurasi, atau utilitas yang tidak dipanggil oleh endpoint.
  - Pola nama file test sama dengan FE; dapat ditempatkan berdampingan atau di __tests__/api.
- CI/Automasi:
  - Pipeline harus menjalankan perintah npm test dan npm run test:coverage sebelum deploy ke Vercel.
  - Hasil test dan coverage digunakan sebagai gate kualitas sebelum rilis.
- QA:
  - QA melakukan validasi fungsional dan integrasi (acceptance/end-to-end) dan memverifikasi bahwa unit test tersedia serta lulus, namun QA tidak menulis/menjalankan unit test FE/BE secara langsung.

## 10. Outputs yang Diharapkan
- Dokumen requirement lengkap dan terstruktur.
- Komponen frontend siap deploy beserta unit test untuk seluruh kode FE yang relevan UI.
- Endpoint API (mis. /api/gallery) beserta unit test terbatas pada app/api dan modul pendukungnya.
- Dokumentasi cara menjalankan test dan membaca hasil (test + coverage).
