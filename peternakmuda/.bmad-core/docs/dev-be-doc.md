# Dokumentasi API Gallery Peternak Muda

## Endpoint Gallery

### GET /api/gallery

Mengambil data galeri Peternak Muda dari file JSON statis.

#### Request
- Method: `GET`
- URL: `/api/gallery`

#### Response
- Status: `200 OK`
- Body: Array data galeri

Contoh response:
```json
[
  {
    "id": 1,
    "title": "Peternak Ayam",
    "image": "/gallery/peternak-ayam.jpg",
    "description": "Aktivitas peternak muda di kandang ayam modern."
  },
  {
    "id": 2,
    "title": "Peternak Kambing",
    "image": "/gallery/peternak-kambing.jpg",
    "description": "Peternak muda merawat kambing dengan teknologi terbaru."
  },
  {
    "id": 3,
    "title": "Peternak Sapi",
    "image": "/gallery/peternak-sapi.jpg",
    "description": "Komunitas peternak muda bersama sapi unggulan."
  }
]
```

#### Catatan
- Data diambil dari file `frontend/data/gallery.json`.
- Endpoint ini digunakan oleh frontend untuk menampilkan galeri pada landing page.
- Untuk pengembangan awal, data masih hardcode. Integrasi database dapat dilakukan pada tahap selanjutnya.