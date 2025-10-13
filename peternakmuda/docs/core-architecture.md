# Arsitektur Inti BMAD-METHOD

## 1. Ringkasan

BMAD-METHOD menyediakan workflow agentik yang terstruktur dan fleksibel untuk membangun dokumentasi terintegrasi serta aplikasi produk (seperti landing page) yang siap diuji dan dideploy. Framework ini dirancang untuk membimbing pengguna dan AI agent melalui langkah-langkah berulang yang berkualitas tinggi dalam perencanaan, pengembangan, dan validasi.

Setelah instalasi framework BMAD-METHOD dan pembuatan project (misal: `peternakmuda`), alur kerja dimulai dari setup tim dan agent, dilanjutkan pembuatan context dan task, lalu diakhiri dengan implementasi dan dokumentasi.

## 2. Diagram Arsitektur Sistem

```mermaid
graph TD
    A[Mulai: Install BMAD-METHOD Framework] --> B[Jalankan npm install & npm run install:bmad]
    B --> C[Generate Folder Proyek: peternakmuda]
    C --> D[Setup Direktori .bmad-core]
    D --> E[Buat agent-teams/team-all.yaml]
    E --> F[Tentukan Agents di .bmad-core/agents/]
    F --> G[Buat Dokumen Context di .bmad-core/context/]
    G --> H[Breakdown Tasks di .bmad-core/tasks/]
    H --> I[Implementasi Docs & Frontend]
    I --> J[Validasi QA & Checklist]
    J --> K[Output: Dokumen Terintegrasi & Landing Page App]
    K --> L[Update/Iterasi untuk Fitur Baru]
    L --> G

    subgraph .bmad-core
        D
        E
        F
        G
        H
    end

    subgraph frontend
        I
    end

    style A fill:#1a73e8,color:#fff
    style K fill:#34a853,color:#fff
```

**Penjelasan Alur:**
- Instalasi dan setup awal menghasilkan folder proyek dan struktur `.bmad-core`.
- Tim dan agent didefinisikan di `agent-teams` dan `agents`.
- Context dan task dibuat sesuai peran dan kebutuhan.
- Implementasi dilakukan di frontend dan didokumentasikan di docs.
- QA dan checklist digunakan untuk validasi.
- Output utama adalah dokumentasi terintegrasi dan landing page yang siap diuji.
- Jika ada fitur baru, alur diulang mulai dari context dan task.

## 3. Komponen Inti

### 3.1. Agent Teams (`bmad-core/agent-teams/`)
- **Fungsi**: Mendefinisikan tim virtual, tugas, dan goal proyek. File seperti `team-all.yaml` berisi daftar anggota, tugas, teknologi, dan tujuan utama.
- **Alur**: Pembuatan tim adalah langkah pertama setelah instalasi, dan dapat dilakukan manual atau dengan bantuan AI Copilot.

### 3.2. Agents (`bmad-core/agents/`)
- **Fungsi**: Mendefinisikan peran, misi, dan workflow setiap agent (analyst, dev, ux-expert, qa, dll).
- **Integrasi**: Semua agent wajib membaca dan mengacu pada `team-all.yaml` untuk memahami tugas dan goal.

### 3.3. Context (`bmad-core/context/`)
- **Fungsi**: Berisi dokumen kebutuhan, guideline, arsitektur, dan roadmap yang dibuat berdasarkan tugas dan peran agent.
- **Alur**: Context dibuat setelah tim dan agent selesai, dan selalu mengacu pada agent masing-masing.

### 3.4. Tasks (`bmad-core/tasks/`)
- **Fungsi**: Task detail yang dijalankan agent sesuai context. Setiap agent membuat task di folder ini sebelum implementasi.
- **Alur**: Task dibuat setelah context selesai dan menjadi acuan kerja agent untuk menghasilkan dokumen atau implementasi.

### 3.5. Docs (`bmad-core/docs/`)
- **Fungsi**: Output dokumen akhir dari setiap agent, seperti PRD, hasil QA, guideline, dan lainnya.

### 3.6. Checklists (`bmad-core/checklists/`)
- **Fungsi**: Berisi checklist proses, story, dan validasi untuk memastikan setiap tahap kerja sesuai standar dan kualitas.

### 3.7. Frontend (`frontend/`)
- **Fungsi**: Implementasi aplikasi Next.js dan komponen UI, hasil dari task dan context yang dibuat oleh agent.

## 4. Alur Kerja & Integrasi

- **Langkah 1:** Instalasi dan setup project dengan `npm run install:bmad`, lalu ikuti instruksi CLI untuk konfigurasi project.
- **Langkah 2:** Buat dan sesuaikan file `team-all.yaml` di `.bmad-core/agent-teams/`.
- **Langkah 3:** Agent membaca dan mengacu pada `team-all.yaml` untuk memahami tugas dan goal.
- **Langkah 4:** Buat context di `.bmad-core/context/` sesuai peran dan kebutuhan agent.
- **Langkah 5:** Agent membuat task di `.bmad-core/tasks/` berdasarkan context.
- **Langkah 6:** Implementasi dilakukan, baik berupa dokumen di `.bmad-core/docs/` maupun langsung di frontend.
- **Langkah 7:** QA dan checklist digunakan untuk validasi hasil kerja.
- **Langkah 8:** Jika ada fitur baru, ulangi alur: update context, task, dan informasikan ke agent terkait.

## 5. Sinkronisasi & Kolaborasi Alur

- Setiap agent wajib membuat folder dan file baru secara otomatis atau manual sesuai kebutuhan.
- Semua perubahan context atau PRD harus diinformasikan ke agent terkait.
- Contoh alur: Analyst membuat story baru di `01_requirements.md`, PM/PO breakdown di `/context/storyplan.md`, agent dev update task di `/tasks/devplan-task.md`, lalu implementasi frontend dan QA mengikuti update tersebut.

## 6. Output

BMAD-METHOD menghasilkan:
- Dokumentasi terintegrasi (PRD, guideline, QA, dsb)
- Produk aplikasi landing page yang siap diuji dan digunakan sesuai standar kebutuhan bisnis dan user.

**Catatan:**  
Checklist harus selalu digunakan di setiap tahap untuk memastikan kualitas dan validasi proses.  
Setiap penambahan fitur baru wajib mengikuti alur yang sama agar integrasi dan kolaborasi antar agent tetap terjaga.
