
# Dokumentasi BMAD Orchestrator Agent: Output & Cara Penggunaan

## 1. Tujuan
Menjelaskan hasil kerja BMAD Orchestrator Agent dalam mengelola dan menjalankan workflow otomatis antar agent pada proyek Landing Page Peternak Muda.

## 2. Hasil Output

### 1. Workflow YAML & Task Sequence
- File utama: `.bmad-core/agent-teams/team-all.yaml`
- Berisi urutan task, dependensi antar agent, dan skenario otomatisasi.
- Digunakan sebagai acuan eksekusi otomatis seluruh proses pengembangan.

### 2. Log Eksekusi & Status Task
- Folder: `.bmad-core/tasks/`
- Berisi log eksekusi workflow, status task, dan hasil otomatisasi.
- Membantu tim memantau progress dan troubleshooting task.

### 3. Dokumentasi Workflow & Penggunaan
- File ini (`bmad-orchestrator-doc.md`) berisi penjelasan cara membaca workflow, urutan task, dan log eksekusi.
- Menjadi referensi bagi seluruh agent untuk memahami alur otomatisasi dan integrasi antar agent.

## 3. Cara Menggunakan Output

- Mulai dari membaca file `team-all.yaml` untuk mengetahui urutan dan dependensi task yang dijalankan otomatis.
- Pantau log eksekusi di folder `tasks` untuk melihat status dan hasil otomatisasi.
- Gunakan dokumentasi ini sebagai panduan memahami workflow, troubleshooting, dan integrasi otomatis antar agent.
- Jika ada perubahan urutan atau penambahan task, BMAD Orchestrator Agent akan mengupdate workflow dan menginformasikan ke seluruh tim.

## 4. Catatan
- BMAD Orchestrator Agent bertanggung jawab memastikan workflow otomatis berjalan lancar dan sesuai kebutuhan proyek.
- Semua agent wajib mengikuti urutan dan dependensi yang telah ditetapkan di workflow YAML untuk menjaga efisiensi dan integrasi kerja.

