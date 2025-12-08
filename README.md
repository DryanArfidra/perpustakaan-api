# Kuis Pilihan Ganda – Jawaban Benar

1. Apa kepanjangan dari SQL?  
**Jawaban: Structured Query Language**

2. Manakah yang termasuk database Relasional (SQL)?  
**Jawaban: PostgreSQL**

3. Perintah untuk mengambil data dari tabel adalah...  
**Jawaban: SELECT**

4. Tipe data yang paling tepat untuk menyimpan harga barang agar presisi adalah...  
**Jawaban: DECIMAL**

5. Apa fungsi PRIMARY KEY pada sebuah tabel?  
**Jawaban: Sebagai pengenal unik setiap baris data**

6. Query untuk menampilkan data produk yang stoknya habis (0) adalah...  
**Jawaban: SELECT * FROM products WHERE stock = 0;**

7. Perintah ORDER BY price DESC artinya...  
**Jawaban: Urutkan harga dari termahal ke termurah**

8. Apa yang terjadi jika menjalankan DELETE FROM products; tanpa WHERE?  
**Jawaban: Semua data di tabel products akan terhapus**

9. Untuk mengubah data yang sudah ada, kita menggunakan perintah...  
**Jawaban: UPDATE**

10. Tipe data VARCHAR(50) artinya...  
**Jawaban: Teks maksimal 50 karakter**



postgres=# \c toko_laptop_db
You are now connected to database "toko_laptop_db" as user "postgres".
toko_laptop_db=# DELETE FROM items;
DELETE 0
toko_laptop_db=# SELECT * FROM items;
 id | name | category | price | is_active
----+------+----------+-------+-----------
(0 rows)


toko_laptop_db=# INSERT INTO items (name, category, price, is_active)
toko_laptop_db-# VALUES
toko_laptop_db-# ('Laptop Acer Aspire 5', 'Laptop', 7500000, TRUE),
toko_laptop_db-# ('Laptop ASUS VivoBook', 'Laptop', 8500000, TRUE),
toko_laptop_db-# ('Monitor 24 inch', 'Monitor', 2000000, TRUE),
toko_laptop_db-# ('Mouse Wireless Logitech', 'Accessory', 300000, TRUE),
toko_laptop_db-# ('Keyboard Mechanical', 'Accessory', 450000, TRUE);
INSERT 0 5
toko_laptop_db=#
toko_laptop_db=# SELECT * FROM items WHERE price > 5000000;
 id |         name         | category |   price    | is_active
----+----------------------+----------+------------+-----------
  6 | Laptop Acer Aspire 5 | Laptop   | 7500000.00 | t
  7 | Laptop ASUS VivoBook | Laptop   | 8500000.00 | t
(2 rows)


toko_laptop_db=# SELECT * FROM items WHERE category = 'Laptop';
 id |         name         | category |   price    | is_active
----+----------------------+----------+------------+-----------
  6 | Laptop Acer Aspire 5 | Laptop   | 7500000.00 | t
  7 | Laptop ASUS VivoBook | Laptop   | 8500000.00 | t
(2 rows)


toko_laptop_db=# SELECT id, name, price FROM items;
 id |          name           |   price
----+-------------------------+------------
  6 | Laptop Acer Aspire 5    | 7500000.00
  7 | Laptop ASUS VivoBook    | 8500000.00
  8 | Monitor 24 inch         | 2000000.00
  9 | Mouse Wireless Logitech |  300000.00
 10 | Keyboard Mechanical     |  450000.00
(5 rows)


toko_laptop_db=# UPDATE items SET price = 7000000 WHERE id = 1;
UPDATE 0
toko_laptop_db=# SELECT id, name, price FROM items ORDER BY price ASC LIMIT 1;
 id |          name           |   price
----+-------------------------+-----------
  9 | Mouse Wireless Logitech | 300000.00
(1 row)


toko_laptop_db=# DELETE FROM items WHERE id = <ID_TERKECIL>;
ERROR:  syntax error at or near "<"
LINE 1: DELETE FROM items WHERE id = <ID_TERKECIL>;
                                     ^
toko_laptop_db=# SELECT * FROM items ORDER BY id;
 id |          name           | category  |   price    | is_active
----+-------------------------+-----------+------------+-----------
  6 | Laptop Acer Aspire 5    | Laptop    | 7500000.00 | t
  7 | Laptop ASUS VivoBook    | Laptop    | 8500000.00 | t
  8 | Monitor 24 inch         | Monitor   | 2000000.00 | t
  9 | Mouse Wireless Logitech | Accessory |  300000.00 | t
 10 | Keyboard Mechanical     | Accessory |  450000.00 | t
(5 rows)