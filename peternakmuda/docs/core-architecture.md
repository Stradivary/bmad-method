# Arsitektur Inti BMAD-METHOD untuk Landing Page Peternak Muda
<!-- filepath: e:\PROJECT\RAMOUZ\bmad-method\peternakmuda\docs\core-architecture.md -->

## 1. Ringkasan

BMAD-METHOD adalah framework yang menyediakan workflow agentik terstruktur dan fleksibel untuk membangun dokumentasi terintegrasi serta aplikasi produk seperti landing page. Pada proyek Landing Page Peternak Muda, flow utama dimulai dari **agent-teams** yang mendefinisikan tim virtual, tugas, dan goal proyek. Seluruh proses perencanaan, pengembangan, dan validasi selalu mengacu pada struktur dan workflow yang ditetapkan di agent-teams.

## 2. Diagram Arsitektur Sistem

```mermaid
graph TD
    subgraph Proyek Peternak Muda
        subgraph BMAD Core
            A[".bmad-core/agent-teams"]
            B[".bmad-core/agents"]
            C[".bmad-core/context"]
            D[".bmad-core/tasks"]
            E[".bmad-core/docs"]
            F[".bmad-core/checklists"]
        end

        subgraph Frontend
            G["frontend/app"]
            H["frontend/components"]
            I["frontend/public"]
            J["frontend/styles"]
        end

        A -- mendefinisikan tim, tugas, dan goal --> B
        B -- mendefinisikan peran dan workflow --> C
        C -- mendefinisikan kebutuhan, guideline, arsitektur --> D
        D -- task detail untuk implementasi --> E
        E -- output dokumen akhir --> F
        F -- validasi proses dan hasil kerja --> E

        G --> H
        H --> I
        H --> J
    end

    subgraph Lingkungan Target
        K["IDE (VS Code, Cursor, dll)"]
        L["Web UI (ChatGPT, Gemini, dsb)"]
    end

    F --> K
    F --> L

    style A fill:#1a73e8,color:#fff
    style E fill:#34a853,color:#fff
```

## 3. Komponen Utama

### 3.1. Agent Teams (`.bmad-core/agent-teams/`)
- **Fungsi Utama**: Titik awal workflow. Mendefinisikan tim virtual, tugas, scope, teknologi, dan goal proyek. File seperti `team-all.yaml` menjadi referensi utama seluruh agent dan proses.
- **Alur**: Semua agents, context, dan task wajib mengacu pada definisi tim dan workflow di agent-teams.

### 3.2. Agents (`.bmad-core/agents/`)
- Mendefinisikan peran, misi, dan workflow setiap agent (analyst, dev, ux-expert, qa, dll).
- Setiap agent membaca dan mengacu pada `team-all.yaml` untuk memahami tugas dan goal.

### 3.3. Context (`.bmad-core/context/`)
- Berisi dokumen kebutuhan, guideline, arsitektur, dan roadmap yang dibuat berdasarkan tugas dan peran agent serta tim.

### 3.4. Tasks (`.bmad-core/tasks/`)
- Task detail yang dijalankan agent sesuai context. Menjadi acuan kerja agent untuk menghasilkan dokumen atau implementasi.

### 3.5. Docs (`.bmad-core/docs/`)
- Fungsi Utama: repositori dokumentasi proses dan hasil kerja yang lebih detail dari setiap task yang dijalankan oleh masing-masing agent (analyst, architect, dev FE, BE, QA, dsb). Berfungsi sebagai living documentation yang menjadi referensi rilis.
- Isi Umum (contoh):
  - PRD dan pembaruan analisis (analyst-prd-doc.md)
  - Ringkasan arsitektur yang dapat dibaca non-teknis
  - Spesifikasi API dan panduan integrasi (dev-be-doc.md)
  - Dokumentasi unit test FE/BE (dev-fe-ut-doc.md, dev-be-ut-doc.md)
  - Test plan, QA checklist, dan laporan hasil pengujian
  - Laporan CI (test + coverage) dan artefak bukti (tautan/log)
  - Catatan keputusan teknis (decision log) dan change log

### 3.6. Checklists (`.bmad-core/checklists/`)
- Berisi checklist proses, story, dan validasi untuk memastikan setiap tahap kerja sesuai standar dan kualitas.

### 3.7. Frontend (`frontend/`)
- Implementasi aplikasi Next.js dan komponen UI, hasil dari task dan context yang dibuat oleh agent.

## 4. Alur Kerja BMAD-METHOD untuk Peternak Muda

1. **Agent-Teams**  
   Definisikan tim, tugas, scope, dan goal di `agent-teams/team-all.yaml`.
2. **Agents**  
   Setiap agent membaca dan mengacu pada agent-teams untuk memahami peran dan workflow.
3. **Context**  
   Dokumen kebutuhan, guideline, dan arsitektur dibuat berdasarkan tugas dan peran agent.
4. **Tasks**  
   Task detail dibuat oleh agent sesuai context dan diimplementasikan secara bertahap.
5. **Docs**  
   Semua hasil kerja didokumentasikan di folder docs dan siap digunakan untuk deploy atau presentasi.
6. **Checklists & QA**  
   Validasi proses dan hasil kerja menggunakan checklist dan QA agent.
7. **Frontend**  
   Implementasi aplikasi dan komponen UI sesuai task dan context yang telah dibuat.

## 5. Integrasi & Delivery

- Semua workflow dimulai dari agent-teams dan dijalankan di IDE maupun Web UI.
- Dokumen dan artefak utama (PRD, arsitektur, checklist, dsb) selalu diupdate dan diinformasikan ke agent terkait.
- Setiap penambahan fitur baru wajib mengikuti alur: update agent-teams, context, task, dan validasi dengan checklist.

## 6. Output Utama

- Dokumentasi terintegrasi (PRD, guideline, QA, dsb)
- Produk aplikasi landing page Peternak Muda yang siap diuji dan digunakan sesuai standar kebutuhan bisnis dan user.

**Catatan:**  
Checklist harus selalu digunakan di setiap tahap untuk memastikan kualitas dan validasi proses.  
Setiap penambahan fitur baru wajib mengikuti alur yang sama agar integrasi dan kolaborasi antar agent tetap terjaga.
