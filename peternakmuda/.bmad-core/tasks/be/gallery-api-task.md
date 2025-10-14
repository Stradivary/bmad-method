# Task: Implementasi API Gallery Peternak Muda
<!-- filepath: e:\PROJECT\RAMOUZ\bmad-method\peternakmuda\.bmad-core\tasks\be-api-spec.md -->

## Tujuan
Membuat API backend di Next.js untuk GET data gallery Peternak Muda menggunakan data hardcode JSON.

## Langkah Kerja

1. Buat folder dan file data gallery:
   - `frontend/data/gallery.json`
   - Isi dengan data gambar dan deskripsi gallery Peternak Muda.

2. Buat API Route di Next.js:
   - `frontend/app/api/gallery/route.ts`
   - Endpoint GET untuk mengirim data gallery dari file JSON.

3. Pastikan API dapat diakses dari frontend (Gallery.tsx) dan mengirim data sesuai kebutuhan UI.

4. Dokumentasikan endpoint dan contoh response di README atau docs.

## Acceptance Criteria
- Endpoint `/api/gallery` tersedia dan mengirim data gallery Peternak Muda.
- Data gallery diambil dari file JSON (hardcode).
- Integrasi dengan frontend berjalan lancar.
- Dokumentasi API sudah dibuat.