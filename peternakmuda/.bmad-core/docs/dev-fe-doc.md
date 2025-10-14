# Dokumentasi Proses Integrasi API Gallery di Frontend

## 1. Tujuan
Menjelaskan langkah-langkah integrasi API GET `/api/gallery` ke komponen Gallery pada frontend Landing Page Peternak Muda.

## 2. Proses Pengerjaan

### Langkah Awal
- Developer membaca dokumentasi endpoint API gallery dari BE Agent.
- Memahami struktur data yang dikirim oleh endpoint `/api/gallery`.

### Langkah Implementasi
- Membuat fungsi fetch data di komponen Gallery menggunakan `fetch`.
- Menambahkan state untuk data gallery, loading, dan error.
- Memanggil API `/api/gallery` pada saat komponen Gallery di-render (useEffect).
- Menyimpan hasil response ke state dan menampilkan data (gambar, judul, deskripsi) sesuai guideline UI/UX.
- Menambahkan tampilan loading dan error agar pengalaman pengguna lebih baik.

### Langkah Akhir
- Melakukan pengujian di berbagai device dan browser untuk memastikan data gallery tampil dengan benar.
- Memastikan tidak ada error di console dan tampilan sesuai desain.
- Melakukan review bersama QA Agent jika diperlukan.

## 3. Hasil Output

- Komponen Gallery yang menampilkan data galeri secara dinamis dari API backend.
- Pengalaman pengguna lebih baik dengan loading dan error state.
- Integrasi API berjalan lancar tanpa error.

## 4. Cara Menggunakan Output

- Komponen Gallery otomatis mengambil data dari endpoint `/api/gallery` saat halaman diakses.
- Jika ingin menambah atau mengubah data galeri, update file `frontend/data/gallery.json` di backend.
- Developer dan QA dapat melakukan validasi dengan membuka halaman Gallery dan memastikan data tampil sesuai spesifikasi.

## 5. Catatan

- Jika terjadi perubahan struktur data atau endpoint, dokumentasi dan komponen Gallery harus diupdate.
- Komunikasi antara Developer dan BE Agent penting untuk menjaga integrasi tetap lancar.