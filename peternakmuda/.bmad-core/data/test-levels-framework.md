# 🧪 Test Levels Framework
> Panduan untuk memastikan kualitas aplikasi melalui pengujian bertingkat.

## 🧭 Level Pengujian
1. **Unit Test**
   - Menguji fungsi atau komponen terkecil (React Components).
   - Framework: Jest.

2. **Integration Test**
   - Memastikan integrasi antar komponen berjalan baik.
   - Contoh: pengujian hubungan Hero → CTA → Form.

3. **System Test**
   - Menguji sistem secara keseluruhan di lingkungan staging.

4. **Acceptance Test**
   - Validasi bersama stakeholder sebelum deploy production.

## 🧩 Tanggung Jawab
| Agent | Level |
|--------|--------|
| Developer | Unit & Integration |
| QA Agent | System & Acceptance |
| PM | Final review acceptance criteria |

## 🔁 Fase Terkait
- Measure → Semua level test aktif.
- Adjust → Bug fixing berdasarkan hasil test.
