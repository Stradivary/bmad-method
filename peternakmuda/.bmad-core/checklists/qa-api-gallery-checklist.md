# Checklist QA: Test API Gallery Peternak Muda
<!-- filepath: e:\PROJECT\RAMOUZ\bmad-method\peternakmuda\.bmad-core\checklists\qa-gallery-api-checklist.md -->

## Checklist Pengujian API Gallery

- [ ] Endpoint `/api/gallery` dapat diakses (HTTP 200 OK)
- [ ] Response berupa array data galeri (minimal 1 item)
- [ ] Setiap item memiliki field: `id`, `title`, `image`, dan `description`
- [ ] Data yang dikirim sesuai dengan isi file `frontend/data/gallery.json`
- [ ] Tidak ada error pada response (valid JSON)
- [ ] Response time API < 1 detik pada kondisi normal
- [ ] API tetap berfungsi jika data gallery diubah/diperbarui
- [ ] Komponen Gallery di frontend berhasil menampilkan data dari API
- [ ] Error state di frontend muncul jika API gagal diakses
- [ ] Tidak ada error di console browser saat fetch data gallery