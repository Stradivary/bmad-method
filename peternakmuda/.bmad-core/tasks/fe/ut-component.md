# Task: Unit Test Komponen Utama Frontend
<!-- filepath: e:\PROJECT\RAMOUZ\bmad-method\peternakmuda\.bmad-core\tasks\fe\ut-component.md -->

## Objective
Memastikan seluruh komponen utama (Hero, About, Gallery, Contact, Footer, CommunityStats) serta file app (layout.tsx, page.tsx) memiliki unit test yang sesuai dengan implementasi di folder `frontend/components/__tests__` dan `frontend/app`, sehingga kualitas dan fungsionalitas terjaga sebelum proses deploy.

## Steps

1. **Setup Testing Environment**
   - Pastikan Jest, React Testing Library, dan jest-dom terpasang.
   - Simpan unit test komponen di `frontend/components/__tests__/`.
   - Simpan unit test app files: `frontend/app/layout.test.tsx` dan `frontend/app/page.test.tsx`.
   - Siapkan mock global di `frontend/setupTests.js` bila diperlukan (misalnya untuk framer-motion, next/font, dan next/navigation) agar test stabil.

2. **Unit Test untuk Setiap Komponen (components/__tests__)**
   - Hero: verifikasi render judul dan tombol CTA.
   - About: verifikasi render heading dan deskripsi.
   - Gallery: verifikasi render heading, data galeri dari API, serta loading dan error state.
   - Contact: verifikasi render heading dan elemen form.
   - Footer: verifikasi render teks legal dan link sosial.
   - CommunityStats: verifikasi render heading/statistik dan minimal satu item statistik.

3. **Unit Test untuk App Files (app/)**
   - layout.tsx:
     - Verifikasi children dirender.
     - Mock modul font (next/font) bila digunakan agar tidak memuat loader asli.
   - page.tsx:
     - Verifikasi halaman dapat dirender tanpa crash.
     - Mock framer-motion agar tidak memuat modul animasi saat test.
     - Mock next/navigation bila digunakan (router, pathname, search params).

4. **Test Props dan Output**
   - Pastikan setiap komponen menerima props dengan benar dan menampilkan output sesuai desain serta guideline UI/UX.

5. **Jalankan dan Validasi Unit Test**
   - Jalankan semua unit test menggunakan perintah `npm test` atau `yarn test`.
   - Pastikan seluruh test di folder `frontend/components/__tests__/` dan `frontend/app/` lulus tanpa error.

6. **Integrasi dengan CI/CD**
   - Pastikan unit test dan coverage dijalankan otomatis sebelum proses deploy.

## Acceptance Criteria
- Setiap komponen utama memiliki file unit test di `frontend/components/__tests__/`.
- Tersedia unit test untuk `frontend/app/layout.tsx` dan `frontend/app/page.tsx`.
- Seluruh unit test lulus tanpa error dan mencakup render, props, serta output sesuai guideline UI/UX.
- Mock diterapkan seperlunya untuk modul yang tidak relevan saat test (misalnya framer-motion, next/font, next/navigation).
- Unit test dijalankan otomatis sebelum proses deploy dan tercakup dalam laporan coverage.