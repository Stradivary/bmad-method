# Task: Unit Test Sukses API GET /api/gallery
// filepath: e:\PROJECT\RAMOUZ\bmad-method\peternakmuda\.bmad-core\tasks\be\ut-api-success.md

## Objective
Membuat unit test yang lulus (tanpa error) untuk route handler GET /api/gallery dengan memock data agar hasil stabil dan tidak bergantung pada sumber data nyata.

## Scope
- Sumber: frontend/app/api/gallery/route.ts
- File test: frontend/app/api/gallery/route.test.ts
- Data dimock: "@/data/gallery.json"

## Prasyarat (Jest Config)
- Pastikan alias path telah dipetakan:
  - moduleNameMapper: "^@/(.*)$": "<rootDir>/$1"
- Gunakan Babel transform (next/babel) atau next-jest sesuai setup proyek.
- Test ini berjalan di environment Node (pakai docblock pada file test).

## What to Test (Happy Path)
- Status response adalah 200.
- Header Content-Type berformat application/json.
- Body adalah array minimal 1 item.
- Setiap item memiliki field: id (number), title (string), image (string), description (string).

## Mocking
- Mock module "@/data/gallery.json" agar respons konsisten dan tidak bergantung file nyata:
  - jest.mock("@/data/gallery.json", () => [ { id, title, image, description }, ... ])

## Steps
1. Buat file test: frontend/app/api/gallery/route.test.ts.
2. Tambahkan docblock environment Node.
3. Mock "@/data/gallery.json" dengan data contoh.
4. Import GET dari "./route" dan jalankan.
5. Uji status, header, struktur array, dan schema item.
6. Jalankan: 
   - npm test
   - npm run test:coverage

## Acceptance Criteria
- Semua testcase happy path lulus tanpa error.
- Data dimock menggunakan jest.mock untuk "@/data/gallery.json".
- Coverage mencakup file route.ts.