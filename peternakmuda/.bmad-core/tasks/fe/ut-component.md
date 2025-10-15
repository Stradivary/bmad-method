# Task: Unit Test Komponen Utama Frontend
<!-- filepath: e:\PROJECT\RAMOUZ\bmad-method\peternakmuda\.bmad-core\tasks\fe\ut-component.md -->

## Objective
Memastikan seluruh komponen utama (Hero, About, Gallery, Contact, Footer, CommunityStats) memiliki unit test yang sesuai dengan implementasi di folder `frontend/components/__tests__`, sehingga kualitas dan fungsionalitas terjaga sebelum proses deploy.

## Steps

1. **Setup Testing Environment**
   - Pastikan Jest dan React Testing Library sudah terpasang di proyek.
   - Semua file unit test disimpan di folder `frontend/components/__tests__/`.

2. **Unit Test untuk Setiap Komponen**
   - Hero: Test render judul dan tombol CTA (`Hero.test.tsx`).
   - About: Test render heading dan deskripsi platform (`About.test.tsx`).
   - Gallery: Test render heading, data galeri dari API, loading, dan error state (`Gallery.test.tsx`).
   - Contact: Test render heading dan form kontak (`Contact.test.tsx`).
   - Footer: Test render teks copyright dan link sosial (`Footer.test.tsx`).
   - CommunityStats: Test render heading statistik dan minimal satu item statistik (`CommunityStats.test.tsx`).

3. **Test Props dan Output**
   - Pastikan setiap komponen menerima props dengan benar dan menampilkan output sesuai desain dan guideline UI/UX.

4. **Jalankan dan Validasi Unit Test**
   - Jalankan semua unit test menggunakan perintah `npm test` atau `yarn test`.
   - Pastikan seluruh test di folder `frontend/components/__tests__/` lulus tanpa error.

5. **Integrasi dengan CI/CD**
   - Pastikan unit test dijalankan otomatis sebelum proses deploy.

## Acceptance Criteria
- Setiap komponen utama memiliki file unit test di `frontend/components/__tests__/`.
- Semua unit test lulus tanpa error.
- Unit test dijalankan otomatis sebelum proses deploy.
- Test mencakup render, props, dan output sesuai guideline UI/UX.
- Komponen CommunityStats memiliki unit test yang memvalidasi render dan data statistik.