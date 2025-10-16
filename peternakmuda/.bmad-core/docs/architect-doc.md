# Architect Doc: Analisis Kebutuhan & Desain Arsitektur

## Ringkasan
Dokumen ini merangkum interpretasi kebutuhan (mengacu team-all.yaml dan requirements) menjadi arsitektur teknis implementatif untuk landing page Peternak Muda berbasis Next.js 15 (App Router) dan TypeScript, termasuk kebijakan unit test FE/BE dan integrasi CI/CD.

## Target & Batasan
- Target: Landing page informatif, cepat, responsif, dengan API Gallery sederhana.
- Batasan:
  - Data awal gallery dari file JSON (`data/gallery.json`)
  - Semua task FE/BE wajib ada unit test; QA tidak menulis/menjalankan UT.

## Keputusan Desain Utama
1. App Router Next.js 15
   - Struktur `app/` dengan `layout.tsx` dan `page.tsx`.
   - API route handler di `app/api/gallery/route.ts`.
2. Path Alias
   - `@/` mengarah ke root frontend untuk import yang rapi (Jest di-map via moduleNameMapper).
3. Unit Test Policy
   - FE: seluruh kode UI relevan (app, components, hooks, utils/lib) diuji; komponen utama wajib ada UT di `components/__tests__/`. Tambahan: `app/layout.test.tsx`, `app/page.test.tsx`.
   - BE: hanya `app/api/**` dan modul pendukung endpoint diuji; disarankan berdampingan `route.test.ts`.
   - CI menjalankan test + coverage sebelum deploy.
4. Mocking Standar
   - `framer-motion`, `next/font`, `next/navigation` dimock saat test.
   - Untuk test BE dapat memock `next/server` atau data `@/data/gallery.json` agar stabil.
5. Performance & UX
   - Komponen ringan, animasi halus (Framer Motion dimock saat test).
   - Responsif mobile-first, a11y dasar.

## Struktur Proyek
Lihat “Struktur Folder” pada 02_architecture.md. Komponen utama: Hero, CommunityStats, About, Gallery, Contact, Footer.

## API Gallery
- GET `/api/gallery` → 200 JSON array of `{ id, title, image, description }`
- Implementasi: `NextResponse.json(gallery)` dari `@/data/gallery.json`
- Error handling sederhana; data kosong → `[]` (200).

## Testing & CI
- Jest + React Testing Library + jest-dom.
- Global env jsdom; override Node untuk test route via docblock.
- Coverage mengumpulkan dari `components/**` dan `app/**` (kecuali berkas test).
- Pipeline: `npm test` dan `npm run test:coverage` sebagai gate; laporan coverage disimpan.

## Risiko & Mitigasi
- Flaky test animasi → mock framer-motion.
- Path alias gagal di Jest → pastikan moduleNameMapper `^@/(.*)$` → `<rootDir>/$1`.
- Perubahan kontrak API → dokumentasi versi & komunikasi lintas tim.

## Tindak Lanjut
- Sinkron berkala dengan PO/Analyst untuk perubahan requirement.
- Tambah guard/validator bila data dinamis diadopsi.
- Pertimbangkan threshold coverage minimum setelah baseline stabil.

Catatan: Jika terdapat perbedaan dengan agents/01_requirements.yaml, lampirkan file tersebut untuk penyelarasan lebih lanjut.
