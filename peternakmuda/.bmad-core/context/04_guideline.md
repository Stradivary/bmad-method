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

## Integrasi Backend
- Data gallery pada section Gallery diambil langsung dari API backend yang diimplementasikan oleh BE Agent menggunakan data hardcode JSON (`/data/gallery.json`)
- Pastikan tampilan gallery responsif dan konsisten dengan guideline warna dan typography

## Unit Test
- Developer wajib membuat unit test untuk setiap komponen utama (Hero, About, CommunityStats, Gallery, Contact, Footer) di folder `/components/__tests__/`
- Unit test harus memastikan komponen dapat dirender, menerima props dengan benar, dan menampilkan output sesuai desain
- Unit test dijalankan otomatis sebelum proses deploy untuk menjaga kualitas dan fungsionalitas UI/UX