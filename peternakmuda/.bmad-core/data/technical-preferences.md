# ⚙️ Technical Preferences
> Standar teknologi dan konfigurasi utama proyek Peternak Muda Web Team.

## 🧱 Stack Teknis
| Kategori | Teknologi |
|-----------|------------|
| Framework | Next.js 15 (App Router) |
| Bahasa | TypeScript |
| Styling | Tailwind CSS |
| Animasi | Framer Motion |
| Testing | Jest |
| Deployment | Vercel |
| Version Control | GitHub |
| CI/CD | GitHub Actions |

## 💡 Prinsip Implementasi
1. Gunakan **App Router** untuk modularitas halaman.  
2. Terapkan **Atomic Design** untuk struktur komponen.  
3. Semua komponen menggunakan **Tailwind** dengan prefix utilitas konsisten.  
4. Tes unit wajib menggunakan **Jest + React Testing Library**.  
5. Setiap PR harus melalui proses **CI linting dan testing otomatis**.  
6. Deploy otomatis ke **Vercel** setelah PR di-merge ke branch `main`.

## 🧩 Fase Terkait
- Build → Implementasi struktur & komponen.
- Measure → Validasi teknis & integrasi.
