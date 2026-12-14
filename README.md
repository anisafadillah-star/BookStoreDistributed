# BookStore Distributed

Aplikasi web toko buku online berbasis **Distributed Database** menggunakan Node.js, Express.js, MariaDB, dan Docker Compose.

## 1. Deskripsi Project

BookStore Distributed merupakan aplikasi toko buku online yang menerapkan konsep database terdistribusi menggunakan tiga database shard. Sistem membagi penyimpanan data ke beberapa server database agar data dapat dikelola secara terdistribusi.

## 2. Teknologi yang Digunakan

- Node.js
- Express.js
- MariaDB
- Docker dan Docker Compose
- HTML, CSS, JavaScript
- MySQL2
- Autocannon untuk pengujian performa API

## 3. Arsitektur Database

Project menggunakan tiga shard:

| Shard | Container | Port | Database |
|---|---|---:|---|
| Shard 1 | bookstore-shard-1 | 3307 | bookstore_shard1 |
| Shard 2 | bookstore-shard-2 | 3308 | bookstore_shard2 |
| Shard 3 | bookstore-shard-3 | 3309 | bookstore_shard3 |

Pembagian data menggunakan strategi horizontal fragmentation berdasarkan ID dengan operasi modulo 3.

- ID dengan sisa 1 masuk Shard 1.
- ID dengan sisa 2 masuk Shard 2.
- ID dengan sisa 0 masuk Shard 3.

Data pelanggan dan buku dibagi ke masing-masing shard. Data kategori disediakan pada setiap shard untuk mendukung kebutuhan query lokal.

## 4. Fitur Aplikasi

- Menampilkan katalog buku.
- Menampilkan daftar pelanggan.
- Mengambil data pelanggan berdasarkan ID dari shard tertentu.
- Menggabungkan data dari beberapa shard (scatter-gather).
- Melakukan pemesanan buku.
- Menjalankan transaksi lintas shard menggunakan pola Saga.
- Mencatat status transaksi berhasil atau gagal.

## 5. Struktur Folder

```text
BookStoreDistributed/
├── database/
│   ├── schema.sql
│   ├── categories.sql
│   ├── seed-shard1.sql
│   ├── seed-shard2.sql
│   └── seed-shard3.sql
├── public/
│   ├── css/
│   ├── js/
│   ├── index.html
│   ├── katalog.html
│   ├── pemesanan.html
│   ├── pesanan-berhasil.html
│   └── riwayat.html
├── src/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   └── app.js
├── .env.example
├── .gitignore
├── docker-compose.yml
├── package.json
└── README.md
```

## 6. Cara Menjalankan Project

### Persyaratan

- Node.js dan npm
- Docker Desktop
- WSL Ubuntu (jika menggunakan Windows)

### Langkah 1: Clone repository

```bash
git clone https://github.com/anisafadillah-star/BookStoreDistributed.git
cd BookStoreDistributed
```

### Langkah 2: Konfigurasi environment

Salin `.env.example` menjadi `.env`.

```bash
cp .env.example .env
```

Sesuaikan konfigurasi password database di dalam `.env`.

### Langkah 3: Instal dependensi

```bash
npm install
```

### Langkah 4: Jalankan database

```bash
docker compose up -d
```

Pastikan ketiga container database berjalan.

```bash
docker ps
```

### Langkah 5: Jalankan aplikasi

```bash
npm run dev
```

Aplikasi dapat diakses melalui:

http://localhost:3000

phpMyAdmin dapat diakses melalui:

http://localhost:8080

## 7. API Endpoint

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/health` | Memeriksa status server |
| GET | `/customers` | Mengambil seluruh pelanggan dari shard aktif |
| GET | `/customers/:id` | Mengambil pelanggan berdasarkan ID |
| GET | `/products` | Mengambil daftar buku dari shard aktif |
| POST | `/orders` | Melakukan pemesanan buku |

### Contoh transaksi pemesanan

```json
{
  "customer_id": 1,
  "book_id": 2,
  "quantity": 1
}
```

Contoh pengujian menggunakan cURL:

```bash
curl -X POST http://localhost:3000/orders \
-H "Content-Type: application/json" \
-d '{"customer_id":1,"book_id":2,"quantity":1}'
```

## 8. Pengujian Performa

Pengujian performa API dilakukan menggunakan Autocannon dengan konfigurasi:

- Connections: 20
- Duration: 15 detik
- Pengujian: 1 shard, 2 shard, dan 3 shard.

Contoh perintah:

```bash
npx autocannon -c 20 -d 15 http://localhost:3000/customers/7

npx autocannon -c 20 -d 15 http://localhost:3000/customers

npx autocannon -c 20 -d 15 http://localhost:3000/products
```

Hasil pengujian digunakan untuk membandingkan throughput dan latency pada setiap konfigurasi shard.

Catatan: jumlah data aktif berbeda pada konfigurasi 1, 2, dan 3 shard sehingga hasil pengujian merupakan gambaran performa implementasi saat ini, bukan perbandingan dengan ukuran dataset yang identik.

## 9. Pengujian Kegagalan Node

Pengujian dilakukan dengan menghentikan salah satu container shard menggunakan perintah:

```bash
docker stop bookstore-shard-2
```

Setelah pengujian, shard dijalankan kembali menggunakan:

```bash
docker start bookstore-shard-2
```

Pengujian ini digunakan untuk mengamati pengaruh kegagalan node terhadap query satu shard dan scatter-gather.

## 10. Repository

GitHub: https://github.com/anisafadillah-star/BookStoreDistributed

---

**BookStore Distributed — Distributed Database Project**
