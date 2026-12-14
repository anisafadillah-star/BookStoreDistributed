
const { activeShards, shardCount } = require('../config/database');

// Mengambil semua buku dari shard aktif
async function getAllBooks(req, res) {
    try {
        const results = await Promise.all(
            activeShards.map(shard =>
                shard.query(
                    `SELECT book_id, title, author, price, stock
                     FROM books`
                )
            )
        );

        const books = results.flatMap(result => result[0]);

        books.sort((a, b) => a.book_id - b.book_id);

        res.json({
            total: books.length,
            shard_count: shardCount,
            data: books
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Gagal mengambil data buku',
            error: error.message
        });
    }
}

module.exports = {
    getAllBooks
};
