# Roadmap & Prioritas Fitur

## Milestone
1. Setup proyek & konfigurasi (Next.js 15 + TS + Tailwind)
2. Konfigurasi testing (Jest, React Testing Library, jest-dom, coverage)
3. Implementasi komponen utama (Hero, CommunityStats, About, Gallery, Contact, Footer)
4. Implementasi API backend untuk Gallery oleh BE Agent (App Router)
5. Unit test:
   - FE: seluruh kode frontend yang relevan UI (app, components, hooks, utils/lib), minimal semua komponen utama
   - BE: route handler di app/api/** dan modul pendukung endpoint
6. QA verifikasi fungsional/integrasi (QA tidak menulis/menjalankan unit test)
7. CI: jalankan test dan coverage sebagai gate sebelum rilis
8. Deploy ke Vercel

## Prioritas Fitur
- Hero & CTA (tinggi)
- CommunityStats (sedang)
- About & Gallery (sedang, Gallery terhubung ke API backend)
- Contact & Footer (sedang)
- Unit test FE untuk komponen dan modul yang digunakan UI (tinggi)
- Unit test BE untuk endpoint app/api dan modul pendukungnya (tinggi)

## Timeline
- Minggu 1: Setup (framework + konfigurasi testing/coverage), implementasi Hero
- Minggu 2: Implementasi About, Gallery (integrasi API backend oleh BE Agent), Contact, Footer, CommunityStats
- Minggu 3: Unit test FE (komponen utama + kode UI relevan), Unit test BE (app/api + modul pendukung), QA verifikasi, CI coverage gate, Deploy

## Catatan Backend
- BE Agent membuat dan mendokumentasikan endpoint Gallery berbasis App Router (contoh: app/api/gallery/route.ts) dengan sumber data hardcode JSON.
- Cakupan unit test BE hanya untuk app/api/** dan modul pendukung yang dipakai endpoint (validator/helper/service).
- Minimal pengujian endpoint: status 200, struktur data { id, title, image, description }, dan penanganan error.

## Catatan Unit Test
- FE: wajib unit test untuk seluruh kode frontend yang relevan dengan UI (app, components, hooks, utils/lib). Pengecualian: file konfigurasi dan deklarasi tipe. Lokasi disarankan untuk komponen: components/__tests__.
- BE: wajib unit test untuk setiap route di app/api dan modul pendukung endpoint. Bisa berdampingan (route.test.ts) atau di __tests__/api.
- QA tidak menulis/menjalankan unit test; QA memverifikasi ketersediaan dan kelulusan unit test sebagai bagian checklist rilis.
- CI menjalankan npm test dan npm run test:coverage sebelum deploy.

## Dokumentasi
- Panduan menjalankan test dan membaca hasil ada di .bmad-core/docs/.