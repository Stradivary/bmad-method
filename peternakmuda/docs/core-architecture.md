# Arsitektur Inti BMAD-METHOD untuk Landing Page Peternak Muda
<!-- filepath: e:\PROJECT\RAMOUZ\bmad-method\peternakmuda\docs\core-architecture.md -->

## 1. Ringkasan

BMAD-METHOD adalah framework yang menyediakan workflow agentik terstruktur dan fleksibel untuk membangun dokumentasi terintegrasi serta aplikasi produk seperti landing page. Tujuan utamanya adalah memberikan alur kerja yang repeatable, berkualitas, dan mudah diadaptasi untuk pengembangan berbasis tim virtual dan AI agent.

Pada proyek Landing Page Peternak Muda, BMAD-METHOD digunakan untuk:
- Perencanaan kebutuhan dan fitur utama
- Desain arsitektur teknis dan UI/UX
- Eksekusi pengembangan secara bertahap dan terkontrol
- Validasi kualitas melalui QA dan checklist

## 2. Diagram Arsitektur Sistem

```mermaid
graph TD
    subgraph Proyek Peternak Muda
        subgraph BMAD Core
            A[".bmad-core"]
            A --> B["agents"]
            A --> C["agent-teams"]
            A --> D["context"]
            A --> E["tasks"]
            A --> F["docs"]
            A --> G["checklists"]
        end

        subgraph Frontend
            H["frontend/app"]
            I["frontend/components"]
            J["frontend/public"]
            K["frontend/styles"]
        end

        B -- mendefinisikan peran dan workflow --> C
        C -- mendefinisikan tim dan tujuan --> D
        D -- mendefinisikan kebutuhan, guideline, arsitektur --> E
        E -- task detail untuk implementasi --> F
        F -- output dokumen akhir --> G
        G -- validasi proses dan hasil kerja --> F

        H --> I
        I --> J
        I --> K
    end

    subgraph Lingkungan Target
        L["IDE (VS Code, Cursor, dll)"]
        M["Web UI (ChatGPT, Gemini, dsb)"]
    end

    F --> L
    F --> M

    style A fill:#1a73e8,color:#fff
    style F fill:#34a853,color:#fff
```

## 3. Komponen Inti

### 3.1. Agents (`.bmad-core/agents/`)
- Mendefinisikan peran, misi, dan workflow setiap agent (analyst, dev, ux-expert, qa, dll).
- Setiap agent memiliki dependensi pada task, template, checklist, dan dokumen context.

### 3.2. Agent Teams (`.bmad-core/agent-teams/`)
- Mendefinisikan tim virtual, tugas, dan goal proyek.
- File seperti `team-all.yaml` berisi daftar anggota, scope, teknologi, dan tujuan utama.

### 3.3. Context (`.bmad-core/context/`)
- Berisi dokumen kebutuhan, guideline, arsitektur, dan roadmap.
- Dibuat berdasarkan tugas dan peran agent serta tim.

### 3.4. Tasks (`.bmad-core/tasks/`)
- Task detail yang dijalankan agent sesuai context.
- Menjadi acuan kerja agent untuk menghasilkan dokumen atau implementasi.

### 3.5. Docs (`.bmad-core/docs/`)
- Output dokumen akhir dari setiap agent, seperti PRD, hasil QA, guideline, dan lainnya.

### 3.6. Checklists (`.bmad-core/checklists/`)
- Berisi checklist proses, story, dan validasi untuk memastikan setiap tahap kerja sesuai standar dan kualitas.

### 3.7. Frontend (`frontend/`)
- Implementasi aplikasi Next.js dan komponen UI, hasil dari task dan context yang dibuat oleh agent.

## 4. Alur Kerja BMAD-METHOD untuk Peternak Muda

1. **Ide & Perencanaan**  
   Analyst dan tim melakukan riset kebutuhan, menyusun PRD, dan mendefinisikan persona utama.
2. **Desain Arsitektur & UI/UX**  
   Architect dan UX Expert membuat dokumen arsitektur teknis dan guideline desain.
3. **Pengembangan Bertahap**  
   Scrum Master membuat story, Developer mengimplementasikan task satu per satu sesuai context dan arsitektur.
4. **Validasi & QA**  
   QA agent melakukan pengujian, review, dan validasi hasil kerja menggunakan checklist.
5. **Dokumentasi & Output**  
   Semua hasil kerja didokumentasikan di folder docs dan siap digunakan untuk deploy atau presentasi.

## 5. Integrasi & Delivery

- Semua workflow dapat dijalankan di IDE maupun Web UI.
- Dokumen dan artefak utama (PRD, arsitektur, checklist, dsb) selalu diupdate dan diinformasikan ke agent terkait.
- Setiap penambahan fitur baru wajib mengikuti alur: update context, task, dan validasi dengan checklist.

## 6. Output Utama

- Dokumentasi terintegrasi (PRD, guideline, QA, dsb)
- Produk aplikasi landing page Peternak Muda yang siap diuji dan digunakan sesuai standar kebutuhan bisnis dan user.

**Catatan:**  
Checklist harus selalu digunakan di setiap tahap untuk memastikan kualitas dan validasi proses.  
Setiap penambahan fitur baru wajib mengikuti alur yang sama agar integrasi dan kolaborasi antar agent tetap terjaga.
