INSERT INTO customers
(customer_id, name, email, password, phone, address)
VALUES
(3, 'Gita', 'gita@example.com', 'TEMPORARY_NOT_FOR_LOGIN', '087777777777', 'Garut'),
(6, 'Hendra', 'hendra@example.com', 'TEMPORARY_NOT_FOR_LOGIN', '088888888888', 'Cimahi'),
(9, 'Intan', 'intan@example.com', 'TEMPORARY_NOT_FOR_LOGIN', '089999999999', 'Sukabumi');

INSERT INTO books
(book_id, title, author, publisher, publication_year, category_id, price, stock, description)
VALUES
(3, 'Algoritma dan Struktur Data', 'Fajar Nugroho', 'Informatika Press', 2023, 1, 100000, 9, 'Materi algoritma dan struktur data'),
(6, 'Bumi', 'Tere Liye', 'Gramedia', 2022, 2, 80000, 11, 'Novel petualangan'),
(9, 'Jaringan Komputer', 'Siti Aminah', 'Media Ilmu', 2024, 3, 105000, 7, 'Dasar jaringan komputer');
