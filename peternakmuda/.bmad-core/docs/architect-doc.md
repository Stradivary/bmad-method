# Dokumentasi Architect: Proses Pembuatan & Pembacaan Arsitektur Landing Page Peternak Muda

## 1. Tujuan
Mendokumentasikan proses kerja Architect Agent dalam merancang, menulis, dan menjelaskan arsitektur teknis untuk Landing Page Peternak Muda, serta memberikan panduan cara membaca dan memahami output arsitektur yang dihasilkan.

## 2. Langkah Kerja Architect

### 1. Analisis Kebutuhan
- Membaca dokumen requirement/PRD dari Analyst Agent di `.bmad-core/context/01_requirements.md`.
- Memahami fitur utama, target user, dan prioritas bisnis.

### 2. Menyusun Struktur Proyek
- Menentukan teknologi utama (Next.js, TypeScript, TailwindCSS, Framer Motion).
- Membuat struktur folder dan file:
  - `/app` : Routing utama
  - `/components` : Komponen UI
  - `/styles` : Konfigurasi Tailwind dan CSS
  - `/public` : Asset statis
  - `/data` : Data hardcode JSON untuk kebutuhan API backend
  - `.bmad-core` : Workflow & context BMAD

### 3. Merancang Integrasi Backend
- Mendefinisikan kebutuhan API backend (misal: API gallery).
- Menentukan skema data dan lokasi file JSON (`/data/gallery.json`).
- Menulis rencana integrasi API backend dengan frontend (Gallery Section).

### 4. Menulis Dokumen Arsitektur
- Mendokumentasikan struktur proyek, dependensi, dan alur integrasi di `.bmad-core/context/02_architecture.md`.
- Menjelaskan diagram folder dan dependensi utama.
- Menulis catatan khusus untuk Backend Engineer (BE Agent) terkait implementasi API.

### 5. Validasi & Review
- Melakukan review bersama tim Dev, BE, dan QA untuk memastikan arsitektur dapat diimplementasikan dengan baik.
- Update dokumen arsitektur jika ada perubahan kebutuhan atau teknologi.

## 3. Cara Membaca Output Dokumen Arsitektur

### Struktur Utama
- **Struktur Proyek**: Menjelaskan teknologi dan folder utama yang digunakan.
- **Struktur Folder**: Diagram atau list folder dan file penting.
- **Dependensi Utama**: Daftar library dan tools yang wajib diinstall.
- **Integrasi Backend**: Penjelasan API backend yang harus dibuat, data yang digunakan, dan cara frontend mengaksesnya.
- **Catatan Backend**: Instruksi khusus untuk BE Agent terkait implementasi API.

### Contoh Pembacaan
- Jika ingin mengetahui lokasi data gallery, lihat bagian `/data/gallery.json`.
- Untuk memahami alur integrasi API, baca bagian "Integrasi Backend" dan "Catatan Backend".
- Untuk setup teknologi, cek bagian "Struktur Proyek" dan "Dependensi Utama".
- Untuk validasi hasil implementasi, pastikan semua langkah di "Catatan Backend" dan "Integrasi" sudah dijalankan.

## 4. Output Architect

- Dokumen arsitektur lengkap di `.bmad-core/context/02_architecture.md`
- Struktur folder dan dependensi yang jelas untuk tim Dev dan BE
- Panduan integrasi API backend untuk Gallery Section
