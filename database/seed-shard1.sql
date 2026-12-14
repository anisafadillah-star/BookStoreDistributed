INSERT INTO customers
(customer_id, name, email, password, phone, address)
VALUES
(1, 'Andi', 'andi@example.com', 'TEMPORARY_NOT_FOR_LOGIN', '081111111111', 'Jakarta'),
(4, 'Budi', 'budi@example.com', 'TEMPORARY_NOT_FOR_LOGIN', '082222222222', 'Bandung'),
(7, 'Citra', 'citra@example.com', 'TEMPORARY_NOT_FOR_LOGIN', '083333333333', 'Sukabumi');

INSERT INTO books
(book_id, title, author, publisher, publication_year, category_id, price, stock, description)
VALUES
(1, 'Belajar PHP Dasar', 'Rudi Hartono', 'Informatika Press', 2024, 1, 85000, 10, 'Buku belajar PHP untuk pemula'),
(4, 'Dasar Pemrograman Java', 'Dewi Lestari', 'Media Ilmu', 2023, 1, 95000, 8, 'Panduan pemrograman Java'),
(7, 'Teknologi Masa Depan', 'Agus Saputra', 'Pustaka Digital', 2025, 3, 110000, 6, 'Pembahasan perkembangan teknologi');
