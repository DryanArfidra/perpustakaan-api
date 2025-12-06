# Perpustakaan API

API untuk manajemen perpustakaan dengan fitur CRUD untuk buku dan anggota.

## Fitur
- ✅ CRUD Lengkap untuk Buku
- ✅ CRUD Lengkap untuk Anggota
- ✅ Search & Filter dengan berbagai parameter
- ✅ Sorting (asc/desc)
- ✅ Pagination
- ✅ Validasi input dengan express-validator
- ✅ Response helper yang konsisten
- ✅ Custom middleware (X-Request-ID & timing)
- ✅ Global error handler
- ✅ Dokumentasi API lengkap

## Teknologi
- Node.js & TypeScript
- Express.js
- express-validator
- UUID untuk ID generation

## Instalasi

### 1. Clone Repository
```bash
git clone <repository-url>
cd perpustakaan-api

## 1. Apa peran utama Backend dalam sebuah aplikasi?

**Jawaban benar:** **b) Mengelola data, logika bisnis, dan komunikasi database**

---

## 2. HTTP Method `POST` digunakan untuk operasi apa dalam CRUD?

**Jawaban benar:** **c) Create**

---

## 3. Apa arti dari HTTP Status Code `201 Created`?

**Jawaban benar:** **b) Data baru berhasil dibuat**

---

## 4. Apa itu Node.js?

**Jawaban benar:** **c) Runtime environment untuk menjalankan JavaScript di luar browser**

---

## 5. Engine JavaScript apa yang digunakan oleh Node.js?

**Jawaban benar:** **c) V8**

---

## 6. Middleware `express.json()` di Express.js digunakan untuk apa?

**Jawaban benar:** **b) Memparsing body request dalam format JSON**

---

## 7. Perbedaan utama antara Route Params dan Query String adalah...

**Jawaban benar:** **b) Route Params untuk identifikasi resource, Query String untuk filter/sorting**

---

## 8. Apa fungsi utama dari Global Error Handler di Express.js?

**Jawaban benar:** **c) Menangkap semua error yang terjadi di aplikasi dan mengirim respons yang konsisten**

---

## 9. Manfaat utama pemisahan Controller, Service, dan Route dalam arsitektur MVC + Service Layer adalah...

**Jawaban benar:** **b) Meningkatkan keterbacaan, pemeliharaan, dan skalabilitas kode**

---

## 10. Apa tanggung jawab utama dari Controller dalam arsitektur MVC?

**Jawaban benar:** **c) Menerima request HTTP, mengambil data, dan menyuruh Service untuk logika bisnis, lalu mengirim respons**

---

Selesai. File ini siap dimasukkan ke repo sebagai `answers.md`.

{
  "success": true,
  "message": "API is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}

{
  "success": true,
  "message": "Daftar buku berhasil diambil",
  "data": [
    {
      "id": "uuid-here",
      "judul": "Laskar Pelangi",
      "penulis": "Andrea Hirata",
      "tahun_terbit": 2005,
      "genre": "Fiksi",
      "isbn": "9789793062792",
      "stok": 15,
      "harga": 75000,
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T10:30:00.000Z"
    }
  ],
  "meta": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "sort_by": "tahun_terbit",
    "sort_order": "desc",
    "search_result": {
      "query": "novel",
      "count": 15
    }
  }
}

{
  "success": true,
  "message": "Buku berhasil ditemukan",
  "data": {
    "id": "uuid-here",
    "judul": "Laskar Pelangi",
    "penulis": "Andrea Hirata",
    "tahun_terbit": 2005,
    "genre": "Fiksi",
    "isbn": "9789793062792",
    "stok": 15,
    "harga": 75000,
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}

{
  "judul": "Bumi Manusia",
  "penulis": "Pramoedya Ananta Toer",
  "tahun_terbit": 1980,
  "genre": "Fiksi Sejarah",
  "isbn": "9789794331234",
  "stok": 10,
  "harga": 85000
}

{
  "success": true,
  "message": "Buku berhasil ditambahkan",
  "data": {
    "id": "new-uuid-here",
    "judul": "Bumi Manusia",
    "penulis": "Pramoedya Ananta Toer",
    "tahun_terbit": 1980,
    "genre": "Fiksi Sejarah",
    "isbn": "9789794331234",
    "stok": 10,
    "harga": 85000,
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}

{
  "success": false,
  "message": "Validasi gagal",
  "errors": [
    {
      "field": "judul",
      "message": "Judul minimal 3 karakter"
    }
  ],
  "error_code": "VALIDATION_ERROR"
}

{
  "judul": "Bumi Manusia (Updated)",
  "harga": 90000,
  "stok": 15
}

{
  "success": true,
  "message": "Buku berhasil diperbarui",
  "data": {
    "id": "uuid-here",
    "judul": "Bumi Manusia (Updated)",
    "penulis": "Pramoedya Ananta Toer",
    "tahun_terbit": 1980,
    "genre": "Fiksi Sejarah",
    "isbn": "9789794331234",
    "stok": 15,
    "harga": 90000,
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:35:00.000Z"
  }
}

{
  "success": true,
  "message": "Buku berhasil dihapus",
  "data": {
    "message": "Book deleted successfully"
  }
}

{
  "success": true,
  "message": "Daftar anggota berhasil diambil",
  "data": [
    {
      "id": "uuid-here",
      "nama": "Budi Santoso",
      "email": "budi@example.com",
      "no_telepon": "081234567890",
      "alamat": "Jl. Merdeka No. 123, Jakarta",
      "status": "active",
      "tanggal_daftar": "2023-01-15T00:00:00.000Z",
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T10:30:00.000Z"
    }
  ],
  "meta": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "sort_by": "nama",
    "sort_order": "asc",
    "search_result": {
      "query": "budi",
      "count": 5
    }
  }
}

{
  "success": true,
  "message": "Anggota berhasil ditemukan",
  "data": {
    "id": "uuid-here",
    "nama": "Budi Santoso",
    "email": "budi@example.com",
    "no_telepon": "081234567890",
    "alamat": "Jl. Merdeka No. 123, Jakarta",
    "status": "active",
    "tanggal_daftar": "2023-01-15T00:00:00.000Z",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}

{
  "nama": "Siti Nurhaliza",
  "email": "siti@example.com",
  "no_telepon": "082345678901",
  "alamat": "Jl. Sudirman No. 456, Bandung"
}

{
  "success": true,
  "message": "Anggota berhasil ditambahkan",
  "data": {
    "id": "new-uuid-here",
    "nama": "Siti Nurhaliza",
    "email": "siti@example.com",
    "no_telepon": "082345678901",
    "alamat": "Jl. Sudirman No. 456, Bandung",
    "status": "active",
    "tanggal_daftar": "2024-01-15T10:30:00.000Z",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}

{
  "nama": "Siti Nurhaliza Updated",
  "status": "inactive"
}

{
  "success": true,
  "message": "Anggota berhasil diperbarui",
  "data": {
    "id": "uuid-here",
    "nama": "Siti Nurhaliza Updated",
    "email": "siti@example.com",
    "no_telepon": "082345678901",
    "alamat": "Jl. Sudirman No. 456, Bandung",
    "status": "inactive",
    "tanggal_daftar": "2023-01-15T00:00:00.000Z",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:35:00.000Z"
  }
}

{
  "success": true,
  "message": "Anggota berhasil dihapus",
  "data": {
    "message": "Member deleted successfully"
  }
}

{
  "success": false,
  "message": "Validasi gagal",
  "errors": [
    {
      "field": "email",
      "message": "Format email tidak valid"
    },
    {
      "field": "tahun_terbit",
      "message": "Tahun terbit harus antara 1000 dan 2024"
    }
  ],
  "error_code": "VALIDATION_ERROR"
}

{
  "success": false,
  "message": "Book not found",
  "error_code": "NOT_FOUND"
}

{
  "success": false,
  "message": "ISBN already exists",
  "error_code": "DUPLICATE_ENTRY"
}

{
  "success": false,
  "message": "Internal server error",
  "error_code": "INTERNAL_SERVER_ERROR"
}