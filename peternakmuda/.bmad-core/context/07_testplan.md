# Test Scenario & QA Checklist

## Tujuan
Memastikan kualitas UI/UX, integrasi API, dan verifikasi hasil unit test melalui CI. QA tidak menulis/menjalankan unit test; QA hanya memverifikasi ketersediaan dan kelulusan UT via laporan CI.

## Skenario Pengujian (UI/UX & Integrasi)
- Hero section tampil dengan benar di semua device
- CTA dapat diklik dan mengarah ke pendaftaran
- CommunityStats menampilkan statistik dengan benar
- About, Gallery, Contact, Footer tampil sesuai desain
- Animasi berjalan smooth di browser utama
- Gallery section menampilkan data dari API backend tanpa error di console
- API backend gallery dapat diakses dan mengirim data sesuai kebutuhan frontend

## Test API Backend (Manual)
Endpoint: GET /api/gallery
- Success
  - Status 200 OK
  - Response JSON array, tiap item memiliki field: id, title, image, description
  - Konten sesuai sumber data (data/gallery.json)
- Error handling
  - Simulasi data kosong/invalid: pastikan response ter-handle (status sesuai implementasi) dan frontend menampilkan error state
- Performa
  - Response time wajar (< 1 detik kondisi normal)
- Alat uji
  - Postman/curl/Insomnia dan Network tab browser

## Frontend Integration Checks
- Gallery melakukan fetch ke /api/gallery saat render
- State loading dan error muncul sesuai kondisi
- Tidak ada error di console
- UI responsif (mobile, tablet, desktop)

## Verifikasi Unit Test via CI (QA tidak menjalankan UT)
- FE Unit Tests
  - Cakupan: seluruh kode FE yang relevan UI (app, components, hooks, utils/lib)
  - Minimal: semua komponen utama (Hero, CommunityStats, About, Gallery, Contact, Footer) mempunyai UT dan lulus
  - Lokasi: frontend/components/__tests__/ (atau berdampingan)
- BE Unit Tests
  - Cakupan: route handler app/api/** dan modul pendukung yang dipakai endpoint (helper/validator/service)
  - Minimal: /api/gallery memiliki UT untuk status 200, struktur data, dan error handling
- CI
  - Memastikan job “test” dan “coverage” sukses
  - Coverage report tersedia (threshold sesuai konfigurasi proyek)

## Checklist
- [ ] Responsif di mobile & desktop
- [ ] Semua link dan CTA berfungsi
- [ ] Konten bebas typo
- [ ] Gambar dan asset tampil sempurna
- [ ] Tidak ada error di console
- [ ] Gallery berhasil fetch dan render data dari API backend
- [ ] Endpoint `/api/gallery` mengirim data sesuai spesifikasi
- [ ] Semua unit test FE/BE lulus di CI (QA verifikasi via laporan CI; QA tidak menjalankan UT)
- [ ] Coverage dijalankan dan dilaporkan di CI sebelum deploy

## Coverage
- Frontend: komponen utama, halaman/komponen di app, hooks, utils/lib yang digunakan UI
- Backend: route handler app/api/** dan modul pendukung endpoint
- Laporan coverage tersedia di pipeline CI

## Exit Criteria
- Semua item checklist terpenuhi
- Job CI untuk test dan coverage sukses
- Gallery terintegrasi tanpa error
- Dokumen pengujian dan hasil tercatat di .bmad-core/docs/