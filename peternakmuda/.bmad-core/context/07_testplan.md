# Test Scenario & QA Checklist

## Skenario Pengujian
- Hero section tampil dengan benar di semua device
- CTA dapat diklik dan mengarah ke pendaftaran
- About, Gallery, Contact, Footer tampil sesuai desain
- Animasi berjalan smooth di browser utama
- **Gallery section menampilkan data dari API backend (gallery) yang dibuat oleh BE Agent**
- API backend gallery dapat diakses dan mengirim data sesuai kebutuhan frontend

## Checklist
- [ ] Responsif di mobile & desktop
- [ ] Semua link dan CTA berfungsi
- [ ] Konten bebas typo
- [ ] Gambar dan asset tampil sempurna
- [ ] Tidak ada error di console
- [ ] Semua komponen lolos unit test Jest
- [ ] Gallery section berhasil fetch dan render data dari API backend
- [ ] Endpoint `/api/gallery` mengirim data sesuai spesifikasi

## Coverage
- Komponen utama
- Routing & navigasi
- Integrasi animasi
- **Integrasi API backend untuk Gallery**