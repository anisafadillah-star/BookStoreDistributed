
const { randomUUID } = require('crypto');
const { getShardById } = require('./shard.service');

async function createOrder({ customerId, bookId, quantity }) {
    const customerDb = getShardById(customerId);
    const bookDb = getShardById(bookId);

    const sagaId = randomUUID();
    const orderId = randomUUID();

    // 1. Periksa apakah pelanggan tersedia
    const [customers] = await customerDb.execute(
        'SELECT customer_id, name FROM customers WHERE customer_id = ?',
        [customerId]
    );

    if (customers.length === 0) {
        throw new Error('Pelanggan tidak ditemukan');
    }

    // 2. Periksa apakah buku tersedia
    const [books] = await bookDb.execute(
        'SELECT book_id, title, price, stock FROM books WHERE book_id = ?',
        [bookId]
    );

    if (books.length === 0) {
        throw new Error('Buku tidak ditemukan');
    }

    const book = books[0];
    const price = Number(book.price);
    const totalAmount = price * quantity;

    // 3. Catat transaksi Saga dengan status pending
    await customerDb.execute(
        `INSERT INTO saga_transactions
        (saga_id, order_id, customer_id, book_id, quantity, status)
        VALUES (?, ?, ?, ?, ?, 'pending')`,
        [sagaId, orderId, customerId, bookId, quantity]
    );

    let stockReserved = false;
    let connection;

    try {
        // 4. Reservasi stok pada database buku
        const [reservation] = await bookDb.execute(
            `UPDATE books
             SET stock = stock - ?
             WHERE book_id = ? AND stock >= ?`,
            [quantity, bookId, quantity]
        );

        if (reservation.affectedRows === 0) {
            await customerDb.execute(
                `UPDATE saga_transactions
                 SET status = 'failed',
                     error_message = 'Stok buku tidak mencukupi'
                 WHERE saga_id = ?`,
                [sagaId]
            );

            throw new Error('Stok buku tidak mencukupi');
        }

        stockReserved = true;

        // 5. Tandai stok sudah direservasi
        await customerDb.execute(
            `UPDATE saga_transactions
             SET status = 'stock_reserved'
             WHERE saga_id = ?`,
            [sagaId]
        );

        // 6. Buat pesanan di database pelanggan
        connection = await customerDb.getConnection();

        await connection.beginTransaction();

        await connection.execute(
            `INSERT INTO orders
            (order_id, customer_id, total_amount, status)
            VALUES (?, ?, ?, 'success')`,
            [orderId, customerId, totalAmount]
        );

        await connection.execute(
            `INSERT INTO order_items
            (order_id, book_id, quantity, price, subtotal)
            VALUES (?, ?, ?, ?, ?)`,
            [orderId, bookId, quantity, price, totalAmount]
        );

        await connection.execute(
            `UPDATE saga_transactions
             SET status = 'success'
             WHERE saga_id = ?`,
            [sagaId]
        );

        await connection.commit();

        return {
            message: 'Pembelian berhasil',
            saga_id: sagaId,
            order_id: orderId,
            customer: customers[0].name,
            book: book.title,
            quantity,
            total_amount: totalAmount,
            status: 'success'
        };

    } catch (error) {

        // Batalkan transaksi lokal jika belum commit
        if (connection) {
            await connection.rollback();
        }

        // 7. Compensation: kembalikan stok jika sebelumnya sudah dikurangi
        if (stockReserved) {
            try {
                await bookDb.execute(
                    `UPDATE books
                     SET stock = stock + ?
                     WHERE book_id = ?`,
                    [quantity, bookId]
                );

                await customerDb.execute(
                    `UPDATE saga_transactions
                     SET status = 'compensated',
                         error_message = ?
                     WHERE saga_id = ?`,
                    [error.message, sagaId]
                );

            } catch (compensationError) {
                console.error(
                    'Compensation gagal:',
                    compensationError
                );

                throw new Error(
                    'Transaksi gagal dan pengembalian stok juga gagal. Perlu pemulihan Saga.'
                );
            }
        }

        throw error;

    } finally {
        if (connection) {
            connection.release();
        }
    }
}

module.exports = {
    createOrder
};
