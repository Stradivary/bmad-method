# Arsitektur Teknis & Struktur Halaman

## Struktur Proyek
- Next.js 15 (App Router)
- TypeScript
- TailwindCSS
- Framer Motion

## Struktur Folder
- `/app` : Routing utama
- `/components` : Komponen UI (Hero, About, Gallery, Contact, Footer)
- `/styles` : Konfigurasi Tailwind dan CSS tambahan
- `/public` : Asset statis (gambar, ikon)
- `/data` : Data hardcode JSON untuk kebutuhan API backend (gallery)
- `/bmad-core` : Workflow & context BMAD

## Dependensi Utama
- next, react, tailwindcss, framer-motion, jest

## Integrasi
- Otomasi deploy ke Vercel
- QA otomatis via workflow BMAD
- **API backend untuk gallery dibuat langsung oleh BE Agent di Next.js, mengambil data dari folder `/data/gallery.json`**

## Diagram Sederhana
```
peternakmuda/
├─ app/
├─ components/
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