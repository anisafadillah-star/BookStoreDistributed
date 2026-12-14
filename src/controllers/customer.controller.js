
const { activeShards, shardCount } = require('../config/database');
const { getShardById } = require('../services/shard.service');

// Mengambil satu pelanggan dari shard yang sesuai
async function getCustomerById(req, res) {
    try {
        const { id } = req.params;
        const db = getShardById(id);

        const [rows] = await db.execute(
            `SELECT customer_id, name, email, phone, address
             FROM customers
             WHERE customer_id = ?`,
            [Number(id)]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: 'Pelanggan tidak ditemukan'
            });
        }

        // Menentukan shard berdasarkan pembagian asli ID modulo 3
        const shardNumber = (Number(id) % 3) || 3;

        res.json({
            shard: `Shard ${shardNumber}`,
            data: rows[0]
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Gagal mengambil data pelanggan',
            error: error.message
        });
    }
}

// Mengambil semua pelanggan dari shard aktif
async function getAllCustomers(req, res) {
    try {
        const results = await Promise.all(
            activeShards.map(shard =>
                shard.query(
                    `SELECT customer_id, name, email, phone, address
                     FROM customers`
                )
            )
        );

        const customers = results.flatMap(result => result[0]);

        customers.sort((a, b) => a.customer_id - b.customer_id);

        res.json({
            total: customers.length,
            shard_count: shardCount,
            data: customers
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Gagal mengambil seluruh pelanggan',
            error: error.message
        });
    }
}

module.exports = {
    getCustomerById,
    getAllCustomers
};
