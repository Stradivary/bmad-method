# Arsitektur Teknis & Struktur Halaman

## Struktur Proyek
- Next.js 15 (App Router)
- TypeScript
- TailwindCSS
- Framer Motion
- Jest (unit testing)

## Struktur Folder
- `/app` : Routing utama
- `/components` : Komponen UI (Hero, CommunityStats, About, Gallery, Contact, Footer)
  - `/components/__tests__` : Unit test untuk setiap komponen utama
- `/styles` : Konfigurasi Tailwind dan CSS tambahan
- `/public` : Asset statis (gambar, ikon)
- `/data` : Data hardcode JSON untuk kebutuhan API backend (gallery)
- `/bmad-core` : Workflow & context BMAD

## Dependensi Utama
- next, react, tailwindcss, framer-motion, jest

## Integrasi
- Otomasi deploy ke Vercel
- QA otomatis via workflow BMAD
- API backend untuk gallery dibuat langsung oleh BE Agent di Next.js, mengambil data dari folder `/data/gallery.json`
- Setiap komponen utama wajib memiliki unit test yang dapat dijalankan otomatis menggunakan Jest di dalam folder `/components/__tests__`

## Diagram Sederhana
```
peternakmuda/
├─ app/
├─ components/
│   └─ __tests__/
├─ styles/
├─ public/
├─ data/
│   └─ gallery.json
├─ bmad-core/
```

## Catatan Backend
- BE Agent bertanggung jawab membuat API backend untuk fitur gallery.
- API gallery diimplementasikan sebagai route di Next.js dan mengambil data dari `/data/gallery.json`.
- Integrasi API dengan frontend Gallery dilakukan secara langsung untuk kebutuhan landing page.

## Catatan Unit Test
- Developer Agent wajib membuat unit test untuk setiap komponen utama di folder `/components/__tests__/`.
- Unit test dijalankan otomatis sebelum proses deploy untuk memastikan kualitas dan fungsionalitas komponen.