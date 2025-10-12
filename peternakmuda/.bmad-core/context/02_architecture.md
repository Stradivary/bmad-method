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
- `/bmad-core` : Workflow & context BMAD

## Dependensi Utama
- next, react, tailwindcss, framer-motion, jest

## Integrasi
- Otomasi deploy ke Vercel
- QA otomatis via workflow BMAD

## Diagram Sederhana
```
peternakmuda/
├─ app/
├─ components/
├─ styles/
├─ public/
├─ bmad-core/
```