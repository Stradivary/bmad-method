# Arsitektur Teknis & Struktur Halaman

## Ringkasan Stack
- Next.js 15 (App Router)
- React 18, TypeScript
- TailwindCSS
- Framer Motion (animasi)
- Jest + React Testing Library (+ jest-dom)
- Vercel (deploy)

## Struktur Folder
```
frontend/
├─ app/                         # App Router (server/client components)
│  ├─ layout.tsx                # Root layout
│  ├─ page.tsx                  # Landing page
│  └─ api/
│     └─ gallery/
│        └─ route.ts            # Endpoint GET /api/gallery
├─ components/                  # Komponen UI
│  ├─ Hero.tsx
│  ├─ CommunityStats.tsx
│  ├─ About.tsx
│  ├─ Gallery.tsx
│  ├─ Contact.tsx
│  ├─ Footer.tsx
│  └─ __tests__/                # Unit test komponen FE
│     ├─ Hero.test.tsx
│     ├─ CommunityStats.test.tsx
│     ├─ About.test.tsx
│     ├─ Gallery.test.tsx
│     ├─ Contact.test.tsx
│     └─ Footer.test.tsx
├─ data/
│  └─ gallery.json              # Sumber data awal (hardcode)
├─ public/                      # Asset statis
├─ styles/                      # Tailwind & CSS tambahan
├─ jest.config.js
├─ setupTests.js
└─ package.json
```

## Alias & Konvensi
- Path alias:
  - Import data/komponen via `@/` → rootDir frontend
  - Jest mapping: `^@/(.*)$` → `<rootDir>/$1`
- Penamaan test: `*.test.ts(x)`/`*.spec.ts(x)`
- Komponen menggunakan functional component + TypeScript props.

## API Backend
- Endpoint: GET `/api/gallery`
- Lokasi: `app/api/gallery/route.ts`
- Response: `200` JSON array of `{ id: number, title: string, image: string, description: string }`
- Sumber data awal: `@/data/gallery.json`
- Error handling sederhana (fase awal):
  - Jika data undefined/invalid → 500 JSON `{ error: "Internal Server Error" }`
  - Jika data kosong → tetap 200 `[]` (disepakati untuk landing)

## Kebijakan Unit Test
- Umum:
  - Semua task FE dan BE wajib menyertakan unit test; test + coverage berjalan di CI sebelum deploy.
- Frontend (FE):
  - Cakupan: seluruh kode FE relevan UI di `app/`, `components/`, `hooks/`, `utils/lib` yang dipakai UI.
  - Pengecualian: file konfigurasi, deklarasi tipe (`*.d.ts`), asset.
  - Lokasi: komponen di `components/__tests__/`; file `app/` boleh berdampingan (`app/layout.test.tsx`, `app/page.test.tsx`).
- Backend (BE):
  - Cakupan: route handler `app/api/**` dan modul pendukung yang dipanggil endpoint (helper/validator/service).
  - Pengecualian: konfigurasi, script deploy, utilitas non-endpoint.
  - Lokasi: berdampingan (`app/api/**/route.test.ts`) atau `__tests__/api/`.

## Konfigurasi Testing (Jest)
- Rekomendasi:
  - Global `testEnvironment: "jsdom"` untuk FE; override Node di test BE dengan docblock `/** @jest-environment node */`.
  - `moduleNameMapper`:
    - `^@/(.*)$` → `<rootDir>/$1`
    - `\\.(css|less|scss|sass)$` → `identity-obj-proxy`
  - Transform: gunakan `next/jest` atau `babel-jest` dengan preset `next/babel`.
  - `setupFilesAfterEnv`: `setupTests.js` (jest-dom, mock global opsional).
  - Coverage:
    - `collectCoverageFrom`: `components/**/*.{ts,tsx}`, `app/**/*.{ts,tsx}`
    - Exclude: `components/__tests__/**`, `.next/**`, `app/**/route.test.ts`

## Integrasi Frontend
- Section Gallery melakukan fetch ke `/api/gallery`.
- FE harus menangani loading & error state.
- Untuk test stabil:
  - Mock `framer-motion` (motion/AnimatePresence)
  - Mock `next/font` pada layout
  - Mock `next/navigation` bila diperlukan

## Aksesibilitas & UX
- Gunakan semantic HTML (header/main/section/footer).
- Query test berbasis role/heading untuk aksesibilitas.
- Kontras warna dan fokus jelas; mobile-first responsive.

## Kinerja & Caching
- Data gallery statis → respons cepat; dapat ditingkatkan dengan HTTP caching bila perlu.
- Optimasi gambar melalui Next/Image saat tersedia aset final.

## Keamanan
- Validasi input (jika ada query/params di fase lanjut).
- Hindari kebocoran data internal di response.
- Terapkan header yang aman (di fase lanjut, bila perlu).

## CI/CD
- Pipeline menjalankan `npm test` dan `npm run test:coverage` sebagai gate sebelum deploy ke Vercel.
- Laporan coverage disimpan sebagai artefak pipeline.

## Catatan QA
- QA tidak menulis/menjalankan unit test; QA memverifikasi ketersediaan dan kelulusan UT via laporan CI serta fokus pada uji fungsional/integrasi.