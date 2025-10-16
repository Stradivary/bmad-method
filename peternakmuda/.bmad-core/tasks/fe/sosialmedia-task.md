# Task: Tambah Akun Sosial Media (Twitter/X dan Facebook) di UI

## Objective
Menambahkan link sosial media resmi ke UI sesuai Dev Plan poin “2. Implementasi Komponen Utama & UI/UX”, dengan standar aksesibilitas dan dukungan unit test.

## Scope
- Komponen: Footer (atau Header/Nav jika digunakan untuk social links).
- Link yang ditambahkan:
  - Twitter/X: https://x.com/peternakmuda
  - Facebook: https://facebook.com/peternakmuda
- Update unit test FE terkait komponen yang diubah.

## Requirements
- Gunakan Next.js Link (atau <a>) dengan atribut:
  - target="_blank" dan rel="noopener noreferrer"
  - aria-label yang jelas (mis. “Twitter Peternak Muda”, “Facebook Peternak Muda”)
  - Teks yang dapat dibaca screen reader; jika pakai ikon, sediakan sr-only text.
- Konsisten dengan guideline UI/UX (warna, hover state, spacing).
- Responsif (mobile, tablet, desktop).

## Steps
1. Tambah dua link sosial (Twitter dan Facebook) pada komponen Footer (atau lokasi sosial media pada desain saat ini).
2. Pastikan gaya mengikuti style Footer/tema yang ada (Tailwind utility sesuai proyek).
3. Tambahkan atribut aksesibilitas (aria-label) dan keamanan (rel, target).
4. Perbarui/ tambahkan unit test:
   - Verifikasi kedua link ada (by role “link” dengan name/aria-label yang sesuai).
   - Verifikasi href sesuai, serta memiliki target="_blank" dan rel termasuk “noopener”.
5. Jalankan test dan coverage:
   - npm test
   - npm run test:coverage

## Unit Test (harus ditambahkan/diupdate)
- File test yang memeriksa:
  - Keberadaan link Twitter dan Facebook.
  - Atribut href, target, dan rel sesuai.
  - Teks/aria-label sesuai dan dapat terdeteksi oleh Testing Library.

## QA Checklist
- Link dapat diklik dan membuka tab baru.
- Tidak ada error di console.
- Kontras/hover state sesuai guideline.
- Aksesibilitas: link terdeteksi screen reader dengan nama yang benar.

## Acceptance Criteria
- Tersedia dua link sosial di UI: Twitter/X dan Facebook dengan URL yang ditentukan.
- Link memiliki atribut aksesibilitas dan keamanan yang benar.
- Unit test lulus untuk memverifikasi keberadaan dan atribut link.
- Coverage berjalan di CI tanpa error.