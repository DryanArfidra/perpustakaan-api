
1.  Relasi antara "Penulis" dan "Buku" (Satu penulis bisa menulis banyak
    buku) adalah...\
    **Jawaban: b. One-to-Many**

2.  Apa fungsi FOREIGN KEY?\
    **Jawaban: b. Menghubungkan satu tabel ke tabel lain**

3.  Jika kita ingin mengambil data dari dua tabel yang saling
    berhubungan, kita menggunakan perintah...\
    **Jawaban: c. JOIN**

4.  Jenis JOIN yang hanya menampilkan data jika kedua tabel memiliki
    pasangan adalah...\
    **Jawaban: c. INNER JOIN**

5.  Apa yang terjadi pada LEFT JOIN jika data di tabel kanan tidak
    ditemukan?\
    **Jawaban: b. Data tabel kanan berisi NULL**

6.  Fungsi agregasi untuk menghitung jumlah baris data adalah...\
    **Jawaban: c. COUNT()**

7.  Perintah GROUP BY biasanya digunakan bersamaan dengan...\
    **Jawaban: c. Fungsi Agregasi (COUNT, SUM, dll)**

8.  Untuk memfilter hasil setelah melakukan GROUP BY, kita
    menggunakan...\
    **Jawaban: b. HAVING**

9.  Apa kegunaan LIMIT dan OFFSET?\
    **Jawaban: c. Untuk Pagination (Halaman)**

10. Dalam relasi Many-to-Many, kita membutuhkan...\
    **Jawaban: c. 3 Tabel (1 tabel pivot/penghubung)**



PS C:\WINDOWS\system32> psql -U postgres
Password for user postgres:

psql (18.1)
WARNING: Console code page (437) differs from Windows code page (1252)
         8-bit characters might not work correctly. See psql reference
         page "Notes for Windows users" for details.
Type "help" for help.

postgres=# \c toko_laptop_db;
You are now connected to database "toko_laptop_db" as user "postgres".
toko_laptop_db=# CREATE TABLE categories (
toko_laptop_db(#   id   SERIAL PRIMARY KEY,
toko_laptop_db(#   name TEXT NOT NULL UNIQUE
toko_laptop_db(# );
ERROR:  relation "categories" already exists
toko_laptop_db=# INSERT INTO categories (name)
toko_laptop_db-# VALUES ('Laptop'), ('Mouse'), ('Keyboard');
INSERT 0 3
toko_laptop_db=# ALTER TABLE items
toko_laptop_db-# ADD COLUMN category_id INT;
ERROR:  column "category_id" of relation "items" already exists
toko_laptop_db=# \d items
                                      Table "public.items"
   Column    |          Type          | Collation | Nullable |              Default          
-------------+------------------------+-----------+----------+-----------------------------------
 id          | integer                |           | not null | nextval('items_id_seq'::regclass)
 name        | character varying(150) |           | not null |
 price       | numeric(12,2)          |           | not null |
 category_id | integer                |           |          |
Indexes:
    "items_pkey" PRIMARY KEY, btree (id)
Foreign-key constraints:
    "items_category_id_fkey" FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL


toko_laptop_db=# SELECT * FROM categories ORDER BY id;
 id |   name
----+----------
  1 | Laptop
  2 | Mouse
  3 | Keyboard
(3 rows)


toko_laptop_db=# INSERT INTO categories (name)
toko_laptop_db-# SELECT 'Laptop'
toko_laptop_db-# WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Laptop');
INSERT 0 0
toko_laptop_db=#
toko_laptop_db=# INSERT INTO categories (name)
toko_laptop_db-# SELECT 'Mouse'
toko_laptop_db-# WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Mouse');
INSERT 0 0
toko_laptop_db=#
toko_laptop_db=# INSERT INTO categories (name)
toko_laptop_db-# SELECT 'Keyboard'
toko_laptop_db-# WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Keyboard');
INSERT 0 0
toko_laptop_db=# SELECT * FROM categories ORDER BY id;
 id |   name
----+----------
  1 | Laptop
  2 | Mouse
  3 | Keyboard
(3 rows)


toko_laptop_db=# UPDATE items
toko_laptop_db-# SET category_id = (SELECT id FROM categories WHERE name = 'Laptop')
toko_laptop_db-# WHERE id IN (1,2,3);
UPDATE 0
toko_laptop_db=# UPDATE items
toko_laptop_db-# SET category_id = (SELECT id FROM categories WHERE name = 'Mouse')
toko_laptop_db-# WHERE name ILIKE '%mouse%' OR name ILIKE '%logitech%' OR name ILIKE '%razer%';
UPDATE 0
toko_laptop_db=# UPDATE items
toko_laptop_db-# SET category_id = (SELECT id FROM categories WHERE name = 'Keyboard')
toko_laptop_db-# WHERE name ILIKE '%keyboard%' OR name ILIKE '%mechanical%' OR name ILIKE '%keychron%';
UPDATE 0
toko_laptop_db=# UPDATE items
toko_laptop_db-# SET category_id = (SELECT id FROM categories WHERE name = 'Laptop')
toko_laptop_db-# WHERE name ILIKE '%lenovo%' OR name ILIKE '%asus%' OR name ILIKE '%acer%' OR name ILIKE '%thinkpad%' OR name ILIKE '%rog%' OR name ILIKE '%swift%';
UPDATE 0
toko_laptop_db=# SELECT id, name, price FROM items WHERE category_id IS NULL ORDER BY id;
 id | name | price
----+------+-------
(0 rows)


toko_laptop_db=# ALTER TABLE items
toko_laptop_db-# ALTER COLUMN category_id SET NOT NULL;
ALTER TABLE
toko_laptop_db=# CREATE INDEX IF NOT EXISTS idx_items_category_id ON items(category_id);
CREATE INDEX
toko_laptop_db=# \q
PS C:\WINDOWS\system32> psql -U postgres
Password for user postgres:

psql (18.1)
WARNING: Console code page (437) differs from Windows code page (1252)
         8-bit characters might not work correctly. See psql reference
         page "Notes for Windows users" for details.
Type "help" for help.

postgres=# \c toko_laptop_db;
You are now connected to database "toko_laptop_db" as user "postgres".
toko_laptop_db=# SELECT
toko_laptop_db-#   i.id,
toko_laptop_db-#   i.name AS item_name,
toko_laptop_db-#   i.price,
toko_laptop_db-#   c.name AS category_name
toko_laptop_db-# FROM items i
toko_laptop_db-# INNER JOIN categories c ON i.category_id = c.id
toko_laptop_db-# ORDER BY i.id;
 id | item_name | price | category_name
----+-----------+-------+---------------
(0 rows)


toko_laptop_db=# SELECT
toko_laptop_db-#   c.name AS category_name,
toko_laptop_db-#   COUNT(i.id) AS total_items
toko_laptop_db-# FROM categories c
toko_laptop_db-# LEFT JOIN items i ON i.category_id = c.id
toko_laptop_db-# GROUP BY c.name
toko_laptop_db-# ORDER BY total_items DESC;
 category_name | total_items
---------------+-------------
 Mouse         |           0
 Keyboard      |           0
 Laptop        |           0
(3 rows)


toko_laptop_db=# WITH max_price AS (
toko_laptop_db(#   SELECT MAX(price) AS price_max FROM items
toko_laptop_db(# )
toko_laptop_db-# SELECT DISTINCT c.name AS category_name, i.name AS item_name, i.price
toko_laptop_db-# FROM items i
toko_laptop_db-# JOIN categories c ON i.category_id = c.id
toko_laptop_db-# JOIN max_price m ON i.price = m.price_max;
 category_name | item_name | price
---------------+-----------+-------
(0 rows)


toko_laptop_db=# SELECT c.name AS category_name, i.name AS item_name, i.price
toko_laptop_db-# FROM items i
toko_laptop_db-# JOIN categories c ON i.category_id = c.id
toko_laptop_db-# ORDER BY i.price DESC
toko_laptop_db-# LIMIT 1;
 category_name | item_name | price
---------------+-----------+-------
(0 rows)


toko_laptop_db=# SELECT id, name, price FROM items ORDER BY id LIMIT 20 OFFSET 0;
 id | name | price
----+------+-------
(0 rows)


toko_laptop_db=# SELECT id, name, price FROM items ORDER BY id LIMIT 20 OFFSET 20;
 id | name | price
----+------+-------
(0 rows)


toko_laptop_db=# SELECT id, name, price FROM items
toko_laptop_db-# WHERE id > 100
toko_laptop_db-# ORDER BY id
toko_laptop_db-# LIMIT 20;
 id | name | price
----+------+-------
(0 rows)


toko_laptop_db=#