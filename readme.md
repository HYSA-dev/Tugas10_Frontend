# Aplikasi Web Fullstack Katalog Produk Digital (Flask REST API + Modular Vanilla JS)

Proyek ini merupakan implementasi aplikasi web fullstack dinamis berbasis arsitektur terpisah (*decoupled frontend-backend*) menggunakan **Flask & MySQL** sebagai penyedia RESTful API serta **HTML5, CSS3 murni, dan Modular ES6 JavaScript (Fetch API)** pada sisi antarmuka pengguna (*frontend*).

Aplikasi ini memiliki pemisahan hak akses tampilan antara **Halaman User Biasa** (etalase katalog publik) dan **Dashboard Admin** (manajemen CRUD penuh).

---

## Fitur Utama

### 1. Backend RESTful API (Flask + SQLAlchemy + MySQL)
- **Relasi Database (1:N):** Menghubungkan tabel `categories` dan `product_items` menggunakan *Foreign Key* dengan serialisasi JSON (`to_dict()`).
- **Pagination & Dynamic Search:** Mendukung *query parameters* `?page=`, `?per_page=`, dan `?search=` menggunakan filter `.ilike()` serta metadata paginasi terstruktur (`current_page`, `total_pages`, `total_items`).
- **Transaksi Atomik Multi-Tabel (`POST`):** Menyimpan data kategori baru (jika belum ada) sekaligus produk baru dalam satu sesi transaksi database dengan mekanisme `db.session.rollback()` otomatis jika terjadi kegagalan.
- **CRUD Lengkap (`GET`, `POST`, `PUT`, `DELETE`):** Mendukung pembacaan data, penambahan transaksi, pembaruan produk/kategori, serta penghapusan data dengan penanganan HTTP status code standar (`200`, `201`, `400`, `404`, `500`).
- **CORS Enabled:** Konfigurasi `Flask-CORS` untuk mengizinkan komunikasi lintas *origin* antara server frontend (port `5500`) dan backend API (port `5000`).

### 2. Frontend Modular (Vanilla JS ES6 + Pure CSS)
- **Arsitektur Modul Terpisah:**
  - `api_service.js`: Modul khusus komunikasi asynchronous ke REST API menggunakan `fetch()` dan `URLSearchParams`.
  - `user_main.js`: Pengendali DOM dan interaksi untuk halaman katalog pengunjung.
  - `admin_main.js`: Pengendali DOM, statistik ringkasan, dan operasi CRUD untuk halaman administrator.
- **Halaman User Biasa (`index.html`):**
  - Hero banner pencarian instan berdasarkan nama produk.
  - Tampilan grid kartu produk responsif dengan *badge* kategori dan format mata uang Rupiah.
  - Modal popup **Lihat Detail** produk dan navigasi *pagination* (`« Sebelumnya` / `Berikutnya »`).
- **Halaman Dashboard Admin (`admin.html`):**
  - Kartu statistik ringkasan (*Total Produk*, *Kategori Ditampilkan*, *Halaman Aktif*).
  - Formulir tambah produk & kategori baru (`POST`).
  - Tabel manajemen data lengkap dengan pencarian, paginasi, modal **Edit (`PUT`)**, dan tombol **Hapus (`DELETE`)**.

---

## Struktur Direktori Proyek

```text
tugas10-fullstack-katalog/
├── backend/                          # RESTful API Server (Flask & MySQL)
│   ├── app/
│   │   ├── __init__.py               # Application Factory, SQLAlchemy, & CORS setup
│   │   ├── models/
│   │   │   └── category_product_models.py  # Model ORM Category & ProductItem (1:N)
│   │   └── routes/
│   │       └── advanced_routes.py    # Endpoint CRUD, Pagination, Search, & Transaction
│   ├── requirements.txt
│   └── run.py                        # Entry point server Flask (port 5000)
│
├── frontend/                         # Antarmuka Web Modular
│   ├── index.html                    # Halaman User Biasa (Katalog Publik)
│   ├── admin.html                    # Halaman Dashboard Admin (Manajemen CRUD)
│   └── assets/
│       ├── css/
│       │   └── style.css             # Stylesheet terpisah (Modern Slate & Indigo Theme)
│       └── js/
│           ├── api_service.js        # Layer Fetch API (GET, POST, PUT, DELETE)
│           ├── user_main.js          # Logika halaman User
│           └── admin_main.js         # Logika halaman Admin
│
└── README.md
```

---

## Daftar Endpoint REST API

Base URL: `http://127.0.0.1:5000/api/v1/advanced/products`

| Method | Endpoint | Query / Body Parameters | Deskripsi |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | `?page=1&per_page=6&search=` | Mengambil daftar produk berelasi dengan paginasi & pencarian |
| `POST` | `/transaction-demo` | JSON: `{ category_name, product_name, price }` | Menyimpan kategori dan produk baru secara atomik |
| `PUT` | `/<int:product_id>` | JSON: `{ category_name, product_name, price }` | Memperbarui data produk dan relasi kategorinya |
| `DELETE` | `/<int:product_id>` | - | Menghapus data produk berdasarkan ID |

---

## Cara Menjalankan Aplikasi Secara Lokal

### Prasyarat
- Python 3.10+
- MySQL Server (XAMPP / Laragon / MySQL Service)
- VS Code + Ekstensi **Live Server**

### 1. Konfigurasi Database & Menjalankan Backend
1. Jalankan layanan **MySQL**, lalu buat database baru bernama `db_backend_stikom`.
2. Masuk ke direktori `backend/`, aktifkan *virtual environment*, dan instal dependensi:
   ```bash
   cd backend
   python -m venv .venv
   source .venv/Scripts/activate   # Windows Git Bash
   pip install -r requirements.txt
   ```
3. Jalankan server Flask:
   ```bash
   python run.py
   ```
   Server API akan aktif di `http://127.0.0.1:5000`.
