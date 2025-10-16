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

# Dokumentasi Task: Unit Test Backend (API Routes)

## Tujuan
- Memastikan seluruh route handler backend di `app/api/**` memiliki unit test yang valid.
- Fokus awal: endpoint GET `/api/gallery` sesuai arsitektur dan requirement.
- Menjaga stabilitas kontrak response dan mencegah regresi melalui coverage di pipeline CI.

## Ruang Lingkup
- Kode backend pada:
  - `frontend/app/api/**/route.ts` (wajib)
  - Modul pendukung yang langsung dipakai endpoint (helper/validator/service) (wajib)
- Pengecualian: file konfigurasi, skrip deploy, utilitas yang tidak dipanggil endpoint.

## Lokasi Berkas Test
- Disarankan berdampingan:
  - `frontend/app/api/gallery/route.test.ts`
- Alternatif terpusat:
  - `frontend/__tests__/api/gallery.test.ts`
- Penamaan: `*.test.ts` atau `*.spec.ts`

## Lingkungan & Konfigurasi
- Gunakan environment Node untuk test route:
  - Tambahkan docblock pada file test: `/** @jest-environment node */`
- Jest config:
  - `testEnvironment: 'jsdom'` secara global untuk FE; override pada test BE via docblock di atas
  - `moduleNameMapper` untuk alias:
    - `^@/(.*)$` → `<rootDir>/$1`
  - `collectCoverageFrom` mencakup `app/**/*.{ts,tsx}` dan kecualikan berkas test
- Integrasi Next.js 15:
  - Gunakan `next/jest` atau `babel-jest` dengan preset `next/babel`

## Strategi Pengujian (GET /api/gallery)
- Happy Path
  - Status 200
  - Header `Content-Type` bertipe JSON
  - Body berupa array, minimal 1 item
  - Validasi skema item: `id:number`, `title:string`, `image:string`, `description:string`
- Konsistensi Data
  - Struktur konsisten dengan sumber data (boleh snapshot struktural)
  - Opsional: tidak ada duplikasi `id`
- Edge Case (opsional, sesuai kebijakan tim)
  - Data kosong: handler mengembalikan array kosong (status 200) atau kebijakan yang disepakati
  - Data invalid: error terkontrol (mis. status 500) dan pesan singkat

## Mocking
- Sumber data:
  - Mock `@/data/gallery.json` untuk hasil stabil dan tidak bergantung file nyata
- Respon Next.js:
  - Jika ingin menghindari dependensi `Request/Response` Node, mock `next/server` (khususnya `NextResponse.json`) agar test tetap berjalan di environment Node tanpa polyfill
- Alternatif polyfill:
  - Jika tidak memock `NextResponse`, gunakan polyfill `undici` untuk `Request/Response` (opsional)

## Menjalankan Test
- Test: `npm test`
- Coverage: `npm run test:coverage`
- CI wajib menjalankan test dan coverage sebelum deploy

## Acceptance Criteria
- Tersedia unit test untuk setiap route handler di `app/api/**`, minimal untuk `/api/gallery`
- Kasus happy path lulus: status 200, header JSON, body array, skema item valid
- (Opsional) Kasus edge minimal dicakup sesuai kebijakan
- Test stabil melalui mocking data atau response, tidak bergantung lingkungan runtime
- Coverage tercatat dan menjadi gate kualitas di pipeline CI

## Output
- Berkas test untuk route API (`route.test.ts`) pada lokasi yang disepakati
- Laporan hasil test dan coverage yang lulus di CI
- Dokumentasi ringkas cara menjalankan test dan kebijakan cakupan

## Catatan QA
- QA tidak menulis atau menjalankan unit test BE
- QA memverifikasi ketersediaan dan kelulusan unit test melalui laporan CI serta fokus pada uji fungsional/integrasi