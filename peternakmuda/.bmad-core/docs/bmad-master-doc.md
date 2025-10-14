# Dokumentasi BMAD Master Agent: Output & Cara Penggunaan

## 1. Tujuan
Menjelaskan hasil kerja BMAD Master Agent dalam mengelola workflow, dependensi, dan orkestrasi seluruh agent pada proyek Landing Page Peternak Muda.

## 2. Hasil Output

### 1. Workflow YAML dan Urutan Task
- File utama: `.bmad-core/agent-teams/team-all.yaml`
- Berisi definisi tim, urutan task, dan dependensi antar agent.
- Digunakan sebagai acuan utama untuk menjalankan workflow otomatis.

### 2. Log Eksekusi Otomatis dan Status Task
- Folder: `.bmad-core/tasks/`
- Berisi log eksekusi, status task, dan hasil otomatisasi dari workflow yang dijalankan.
- Membantu tim memantau progress dan troubleshooting jika ada kendala.

### 3. Dokumentasi Workflow dan Cara Penggunaan
- File ini (`bmad-master-doc.md`) berisi penjelasan cara membaca workflow, urutan task, dan log eksekusi.
- Menjadi referensi bagi seluruh agent untuk memahami alur kerja dan integrasi antar agent.

## 3. Cara Menggunakan Output

- Mulai dari membaca file `team-all.yaml` untuk mengetahui urutan dan dependensi task.
- Pantau log eksekusi di folder `tasks` untuk melihat status dan hasil otomatisasi.
- Gunakan dokumentasi ini sebagai panduan memahami workflow, troubleshooting, dan integrasi antar agent.
- Jika ada perubahan workflow, BMAD Master Agent akan mengupdate YAML dan menginformasikan ke seluruh tim.

## 4. Catatan
- BMAD Master Agent bertanggung jawab menjaga konsistensi workflow dan integrasi antar agent.
- Semua tim wajib mengikuti urutan dan dependensi yang telah ditetapkan di workflow YAML.