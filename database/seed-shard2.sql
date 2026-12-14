INSERT INTO customers
(customer_id, name, email, password, phone, address)
VALUES
(2, 'Dina', 'dina@example.com', 'TEMPORARY_NOT_FOR_LOGIN', '084444444444', 'Bogor'),
(5, 'Eko', 'eko@example.com', 'TEMPORARY_NOT_FOR_LOGIN', '085555555555', 'Depok'),
(8, 'Fitri', 'fitri@example.com', 'TEMPORARY_NOT_FOR_LOGIN', '086666666666', 'Cianjur');

INSERT INTO books
(book_id, title, author, publisher, publication_year, category_id, price, stock, description)
VALUES
(2, 'Pemrograman Python', 'Andi Wijaya', 'Informatika Press', 2024, 1, 90000, 12, 'Belajar Python dari dasar'),
(5, 'Laskar Pelangi', 'Andrea Hirata', 'Bentang Pustaka', 2022, 2, 75000, 15, 'Novel tentang perjuangan pendidikan'),
(8, 'Kecerdasan Buatan', 'Bambang Setiawan', 'Media Ilmu', 2025, 3, 125000, 5, 'Pengantar kecerdasan buatan');
