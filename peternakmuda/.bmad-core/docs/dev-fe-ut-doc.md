# Dokumentasi Task: Unit Test Komponen Utama Frontend

## Tujuan
Mendokumentasikan proses pembuatan dan validasi unit test untuk seluruh komponen utama (Hero, About, Gallery, Contact, Footer, CommunityStats) di folder `frontend/components/__tests__`, agar kualitas dan fungsionalitas aplikasi terjaga sebelum proses deploy.

## Proses Pengerjaan

### 1. Setup Testing Environment
- Pastikan Jest dan React Testing Library sudah terpasang di proyek.
- Semua file unit test disimpan di folder `frontend/components/__tests__/`.

### 2. Pembuatan Unit Test
- Setiap komponen utama dibuatkan file unit test terpisah:
  - Hero: Test render judul dan tombol CTA (`Hero.test.tsx`)
  - About: Test render heading dan deskripsi platform (`About.test.tsx`)
  - Gallery: Test render heading, data galeri dari API, loading, dan error state (`Gallery.test.tsx`)
  - Contact: Test render heading dan form kontak (`Contact.test.tsx`)
  - Footer: Test render teks copyright dan link sosial (`Footer.test.tsx`)
  - CommunityStats: Test render heading statistik dan minimal satu item statistik (`CommunityStats.test.tsx`)

### 3. Validasi Props dan Output
- Pastikan setiap komponen menerima props dengan benar dan menampilkan output sesuai desain dan guideline UI/UX.

### 4. Menjalankan Unit Test
- Jalankan semua unit test menggunakan perintah `npm test` atau `yarn test`.
- Pastikan seluruh test di folder `frontend/components/__tests__/` lulus tanpa error.

### 5. Integrasi dengan CI/CD
- Unit test dijalankan otomatis sebelum proses deploy untuk memastikan aplikasi tetap berkualitas.

## Hasil Output
- File unit test untuk setiap komponen utama di `frontend/components/__tests__/`.
- Laporan hasil test yang menunjukkan semua komponen berfungsi sesuai spesifikasi.

## Cara Menggunakan
- Developer menulis dan menjalankan unit test setiap kali ada perubahan pada komponen utama.
- Unit test dijalankan otomatis pada pipeline CI/CD sebelum aplikasi dideploy.
- Jika ada test yang gagal, perbaiki komponen atau test hingga semua lulus.

## Acceptance Criteria
- Setiap komponen utama memiliki file unit test di `frontend/components/__tests__/`.
- Semua unit test lulus tanpa error.
- Unit test dijalankan otomatis sebelum proses deploy.
- Test mencakup render, props, dan output sesuai guideline UI/UX.
- Komponen CommunityStats memiliki unit test yang memvalidasi render dan data statistik.