# Architect Checklist

## Purpose
Checklist untuk memastikan arsitektur proyek Peternak Muda sesuai standar BMAD dan scalable untuk Next.js 15 (App Router).

## Architecture Review
- [ ] Struktur folder `app/` sudah sesuai atomic design.
- [ ] Konfigurasi `tailwind.config.js` sudah terpasang dan berjalan.
- [ ] File global `layout.tsx` dan `globals.css` sudah dikonfigurasi.
- [ ] Komponen reusable ditempatkan di `components/shared/`.
- [ ] Routing mengikuti pattern `/app/(pages)/[section]/page.tsx`.
- [ ] Integrasi Framer Motion sudah siap digunakan untuk animasi.
- [ ] SEO metadata ditangani di `app/layout.tsx`.

## Technical Standards
- [ ] Menggunakan TypeScript di semua file `.tsx`.
- [ ] Komponen mematuhi prinsip atomic design.
- [ ] Environment variables disiapkan (`.env.local`).
- [ ] Struktur `.bmad-core` sinkron dengan workflow dan agents.
