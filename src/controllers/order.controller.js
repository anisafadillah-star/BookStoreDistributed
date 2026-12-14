
const { createOrder } = require('../services/saga.service');

async function storeOrder(req, res) {
    try {
        const customerId = Number(req.body.customer_id);
        const bookId = Number(req.body.book_id);
        const quantity = Number(req.body.quantity);

        if (
            !Number.isSafeInteger(customerId) ||
            customerId <= 0 ||
            !Number.isSafeInteger(bookId) ||
            bookId <= 0 ||
            !Number.isSafeInteger(quantity) ||
            quantity <= 0
        ) {
            return res.status(400).json({
                message: 'customer_id, book_id, dan quantity harus berupa bilangan bulat positif'
            });
        }

        const result = await createOrder({
            customerId,
            bookId,
            quantity
        });

        return res.status(201).json(result);

    } catch (error) {
        console.error(error);

        const statusCode =
            error.message.includes('tidak ditemukan') ? 404 :
            error.message.includes('Stok buku tidak mencukupi') ? 409 :
            500;

        return res.status(statusCode).json({
            message: error.message
        });
    }
}

module.exports = {
    storeOrder
};
