# Arsitektur Teknis & Struktur Halaman

## Struktur Proyek
- Next.js 15 (App Router)
- TypeScript
- TailwindCSS
- Framer Motion
- Jest (unit testing)
- React Testing Library (+ jest-dom)

## Struktur Folder
- `/app` : Routing utama (App Router) dan server actions
  - `/app/api` : Route handler backend (mis. `/app/api/gallery/route.ts`)
  - (opsional) unit test bisa berdampingan: `/app/api/gallery/route.test.ts`
- `/components` : Komponen UI (Hero, CommunityStats, About, Gallery, Contact, Footer)
  - `/components/__tests__` : Unit test untuk komponen UI
- `/styles` : Konfigurasi Tailwind dan CSS tambahan
- `/public` : Asset statis (gambar, ikon)
- `/data` : Data hardcode JSON untuk kebutuhan API backend (gallery)
- `/.bmad-core` : Workflow & context BMAD

Catatan penempatan unit test:
- FE: test boleh berdampingan (Component.test.tsx) atau di `/components/__tests__/`
- BE: test diletakkan berdampingan dengan route (`app/api/**`) atau pada folder khusus `__tests__/api` sesuai preferensi proyek

## Dependensi Utama
- next, react, tailwindcss, framer-motion
- jest, @testing-library/react, @testing-library/jest-dom, babel-jest

## Integrasi
- Otomasi deploy ke Vercel via workflow BMAD
- API backend untuk gallery dibuat oleh BE Agent di Next.js, membaca data dari `/data/gallery.json`
- CI menjalankan unit test dan coverage sebelum deploy

## Kebijakan Unit Test
- Frontend (FE):
  - Wajib menulis unit test untuk seluruh kode FE yang relevan: `app/` (komponen client/server), `components/`, serta util FE (hooks/utils/lib) yang dipakai UI.
  - Pengecualian: file konfigurasi (next.config.js, tailwind/postcss), deklarasi tipe (*.d.ts).
  - Lokasi: berdampingan atau di `/components/__tests__/`.
- Backend (BE):
  - Wajib menulis unit test untuk route handler di `app/api/**` dan modul pendukung yang dipakai endpoint (validator/helper/service).
  - Tidak perlu test untuk skrip deploy/konfigurasi.
  - Lokasi: berdampingan (mis. `app/api/gallery/route.test.ts`) atau `__tests__/api`.

- QA:
  - QA tidak menulis/menjalankan unit test. QA memverifikasi ketersediaan dan kelulusan UT sebagai bagian dari checklist release, serta fokus pada pengujian fungsional/integrasi.

## Diagram Sederhana
```
peternakmuda/
├─ app/
│  └─ api/
│     └─ gallery/
│        ├─ route.ts
│        └─ route.test.ts        # contoh lokasi UT BE (opsional)
├─ components/
│  ├─ Hero.tsx
│  ├─ ...
│  └─ __tests__/                 # UT FE komponen
│     ├─ Hero.test.tsx
│     └─ ...
├─ styles/
├─ public/
├─ data/
│  └─ gallery.json
├─ .bmad-core/
```

## Catatan Backend
- BE Agent membuat route API (mis. `/api/gallery`) berbasis App Router.
- Sumber data awal: `/data/gallery.json`.
- Sertakan unit test minimal: status 200, struktur data benar (id, title, image, description), dan penanganan error.

## Catatan Unit Test
- FE: seluruh komponen utama (Hero, CommunityStats, About, Gallery, Contact, Footer) wajib memiliki UT.
- BE: seluruh route `app/api/**` dan modul pendukung yang dipakai endpoint wajib memiliki UT.
- UT dan coverage dijalankan otomatis di pipeline sebelum deploy.