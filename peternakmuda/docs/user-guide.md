# Panduan Pengguna BMAD-METHOD

Panduan ini membantu Anda memahami dan menggunakan BMAD-METHOD untuk perencanaan dan pengembangan berbasis AI secara agile.

## Alur Rencana dan Eksekusi BMAD

BMAD-METHOD mengikuti workflow terstruktur mulai dari perencanaan hingga eksekusi.  
Instalasi dilakukan di root folder proyek baru Anda.  
Untuk perencanaan, Anda dapat menggunakan web agent atau IDE agent agar hasil lebih efisien dan berkualitas.

### Diagram Workflow Perencanaan

```mermaid
graph TD
    A["Mulai: Ide Proyek"] --> B{"Opsional: Riset Analyst"}
    B -->|Ya| C["Analyst: Brainstorming (Opsional)"]
    B -->|Tidak| G{"Brief Proyek Tersedia?"}
    C --> C2["Analyst: Riset Pasar (Opsional)"]
    C2 --> C3["Analyst: Analisis Kompetitor (Opsional)"]
    C3 --> D["Analyst: Buat Brief Proyek"]
    D --> G
    G -->|Ya| E["PM: Buat PRD dari Brief (Fast Track)"]
    G -->|Tidak| E2["PM: Buat PRD Interaktif (Lebih Banyak Pertanyaan)"]
    E --> F["PRD Berisi FR, NFR, Epics & Stories"]
    E2 --> F
    F --> F2{"Butuh UX?"}
    F2 -->|Ya| F3["UX Expert: Buat Spesifikasi Front End"]
    F2 -->|Tidak| H["Arsitek: Buat Arsitektur dari PRD"]
    F3 --> F4["UX Expert: Generate UI Prompt untuk Lovable/V0 (Opsional)"]
    F4 --> H2["Arsitek: Buat Arsitektur dari PRD + UX Spec"]
    H --> Q{"Strategi Test Awal? (Opsional)"}
    H2 --> Q
    Q -->|Ya| R["QA: Test Awal pada Area Risiko Tinggi"]
    Q -->|Tidak| I
    R --> I["PO: Jalankan Master Checklist"]
    I --> J{"Dokumen Selaras?"}
    J -->|Ya| K["Perencanaan Selesai"]
    J -->|Tidak| L["PO: Update Epics & Stories"]
    L --> M["Update PRD/Arsitektur sesuai kebutuhan"]
    M --> I
    K --> N["📁 Pindah ke IDE (Jika dari Web Agent Platform)"]
    N --> O["PO: Shard Dokumen"]
    O --> P["Siap untuk Siklus SM/Dev"]

    style A fill:#f5f5f5,color:#000
    style B fill:#e3f2fd,color:#000
    style C fill:#e8f5e9,color:#000
    style C2 fill:#e8f5e9,color:#000
    style C3 fill:#e8f5e9,color:#000
    style D fill:#e8f5e9,color:#000
    style E fill:#fff3e0,color:#000
    style E2 fill:#fff3e0,color:#000
    style F fill:#fff3e0,color:#000
    style F2 fill:#e3f2fd,color:#000
    style F3 fill:#e1f5fe,color:#000
    style F4 fill:#e1f5fe,color:#000
    style G fill:#e3f2fd,color:#000
    style H fill:#f3e5f5,color:#000
    style H2 fill:#f3e5f5,color:#000
    style Q fill:#e3f2fd,color:#000
    style R fill:#ffd54f,color:#000
    style I fill:#f9ab00,color:#fff
    style J fill:#e3f2fd,color:#000
    style K fill:#34a853,color:#fff
    style L fill:#f9ab00,color:#fff
    style M fill:#fff3e0,color:#000
    style N fill:#1a73e8,color:#fff
    style O fill:#f9ab00,color:#fff
    style P fill:#34a853,color:#fff
```

### Transisi Web UI ke IDE

**Poin Penting:**  
Setelah PO memastikan dokumen selaras, pindahkan dokumen ke folder proyek Anda:

1. **Salin Dokumen:** Pastikan `docs/analyst-prd-doc.md` dan `docs/architect-doc.md` ada di folder `docs/`.
2. **Buka di IDE:** Mulai pengembangan di IDE pilihan Anda.
3. **Shard Dokumen:** PO melakukan sharding PRD dan Arsitektur.
4. **Mulai Pengembangan:** Lanjutkan ke siklus pengembangan inti.

### Fungsi Folder docs/
- Tujuan: menjadi pusat dokumentasi proses dan hasil kerja yang lebih detail dari setiap task yang dijalankan oleh masing-masing agent (Analyst, Architect, Dev FE, BE, QA, dsb). Bersifat living documentation untuk referensi rilis.
- Isi Umum:
  - PRD dan pembaruan analisis (analyst-prd-doc.md)
  - Ringkasan/arsitektur teknis yang mudah dibaca
  - Spesifikasi API dan panduan integrasi (dev-be-doc.md)
  - Dokumentasi unit test FE/BE (dev-fe-ut-doc.md, dev-be-ut-doc.md)
  - Test plan, QA checklist, dan laporan hasil pengujian
  - Laporan CI (test + coverage) dan artefak bukti (tautan/log)
  - Decision log dan change log
- Struktur Disarankan (per agent/topik):
  - docs/analyst-prd-doc.md
  - docs/dev-fe-ut-doc.md
  - docs/dev-be-doc.md
  - docs/dev-be-ut-doc.md
  - docs/qa-test-report.md

### Siklus Pengembangan Inti (IDE)

Setelah perencanaan selesai, BMAD mengikuti workflow pengembangan terstruktur:

```mermaid
graph TD
    A["Mulai Fase Pengembangan"] --> B["SM: Review Catatan Story Dev/QA Sebelumnya"]
    B --> B2["SM: Draft Story dari Epic Shard + Arsitektur"]
    B2 --> S{"Story Risiko Tinggi? (Opsional)"}
    S -->|Ya| T["QA: *risk + *design pada Draft Story"]
    S -->|Tidak| B3
    T --> U["Strategi Test & Profil Risiko Dibuat"]
    U --> B3{"PO: Validasi Draft Story (Opsional)"}
    B3 -->|Validasi Diminta| B4["PO: Validasi Story dengan Artefak"]
    B3 -->|Lewati Validasi| C{"Persetujuan User"}
    B4 --> C
    C -->|Disetujui| D["Dev: Eksekusi Task Secara Berurutan"]
    C -->|Perlu Perubahan| B2
    D --> E["Dev: Implementasi Task + Test"]
    E --> V{"QA Mid-Dev? (Opsional)"}
    V -->|Ya| W["QA: *trace atau *nfr untuk Validasi Awal"]
    V -->|Tidak| F
    W --> X["Dev: Perbaiki Coverage/NFR"]
    X --> F["Dev: Jalankan Semua Validasi"]
    F --> G["Dev: Tandai Siap Review + Tambah Catatan"]
    G --> H{"Verifikasi User"}
    H -->|Minta QA Review| I["QA: Review Test Architect + Quality Gate"]
    H -->|Setujui Tanpa QA| M["Pastikan Semua Regression Test & Linting Lulus"]
    I --> J["QA: Analisis Test Architecture + Refactoring Aktif"]
    J --> L{"Keputusan QA"}
    L -->|Perlu Dev| D
    L -->|Disetujui| M
    H -->|Perlu Perbaikan| D
    M --> N["KOMIT PERUBAHAN SEBELUM LANJUT!"]
    N --> Y{"Perlu Update Gate?"}
    Y -->|Ya| Z["QA: *gate untuk Update Status"]
    Y -->|Tidak| K
    Z --> K["Tandai Story Selesai"]
    K --> B

    style A fill:#f5f5f5,color:#000
    style B fill:#e8f5e9,color:#000
    style B2 fill:#e8f5e9,color:#000
    style S fill:#e3f2fd,color:#000
    style T fill:#ffd54f,color:#000
    style U fill:#ffd54f,color:#000
    style B3 fill:#e3f2fd,color:#000
    style B4 fill:#fce4ec,color:#000
    style C fill:#e3f2fd,color:#000
    style D fill:#e3f2fd,color:#000
    style E fill:#e3f2fd,color:#000
    style V fill:#e3f2fd,color:#000
    style W fill:#ffd54f,color:#000
    style X fill:#e3f2fd,color:#000
    style F fill:#e3f2fd,color:#000
    style G fill:#e3f2fd,color:#000
    style H fill:#e3f2fd,color:#000
    style I fill:#f9ab00,color:#fff
    style J fill:#ffd54f,color:#000
    style K fill:#34a853,color:#fff
    style L fill:#e3f2fd,color:#000
    style M fill:#ff5722,color:#fff
    style N fill:#d32f2f,color:#fff
    style Y fill:#e3f2fd,color:#000
    style Z fill:#ffd54f,color:#000
```

## Prasyarat

Sebelum instalasi BMAD-METHOD, pastikan Anda memiliki:

- **Node.js** ≥ 18, **npm** ≥ 9
- **Git** sudah terinstall dan dikonfigurasi
- **(Opsional)** VS Code dengan plugin "Markdown All in One" dan "Markdown Preview Mermaid Support"

## Instalasi

```bash
git clone https://github.com/bmad-code-org/BMAD-METHOD.git
cd bmad-method
npm install
npm run install:bmad
```
- Ikuti instruksi CLI untuk konfigurasi project, judul, dan setup hingga selesai.

## Integrasi dengan IDE

- **Manajemen Konteks:** Pastikan file yang relevan selalu ada di context.
- **Pemilihan Agent:** Gunakan agent sesuai tugas.
- **Pengembangan Iteratif:** Kerjakan task kecil dan fokus.
- **Organisasi File:** Jaga struktur proyek tetap rapi.
- **Commit Rutin:** Simpan perubahan secara berkala.

## Agent QA (Test Architect)

QA agent di BMAD berperan sebagai Test Architect, bertanggung jawab atas strategi pengujian, quality gate, dan validasi risiko.

### Perintah Utama QA

```bash
@qa *risk {story}       # Analisis risiko sebelum pengembangan
@qa *design {story}     # Buat strategi pengujian
@qa *trace {story}      # Verifikasi coverage saat pengembangan
@qa *nfr {story}        # Validasi kualitas non-fungsional
@qa *review {story}     # Review komprehensif + refactoring
@qa *gate {story}       # Update status quality gate
```

### Standar Kualitas QA

- **Tidak Ada Test Flaky**
- **Tidak Ada Hard Wait**
- **Test Stateless & Parallel-Safe**
- **Self-Cleaning**
- **Level Test Sesuai**
- **Assertion Eksplisit**

## Output Utama

BMAD-METHOD menghasilkan:
- Dokumentasi terintegrasi (PRD, guideline, QA, dsb)
- Produk aplikasi landing page yang siap diuji dan digunakan sesuai standar kebutuhan bisnis dan user.

## Kesimpulan

BMAD-METHOD dirancang untuk mempercepat proses pengembangan dengan workflow agentik yang terstruktur, kolaboratif, dan mudah diadaptasi.  
Gunakan BMAD sebagai alat bantu untuk meningkatkan kualitas dan efisiensi proyek Anda, baik dokumentasi maupun produk aplikasi.
