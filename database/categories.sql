INSERT INTO categories (category_id, category_name) VALUES
(1, 'Pemrograman'),
(2, 'Novel'),
(3, 'Teknologi')
ON DUPLICATE KEY UPDATE
category_name = VALUES(category_name);
