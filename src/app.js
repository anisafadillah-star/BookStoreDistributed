require('dotenv').config();

const express = require('express');
const cors = require('cors');

const customerRoutes = require('./routes/customer.routes');
const bookRoutes = require('./routes/book.routes');
const orderRoutes = require('./routes/order.routes');
const app = express();

app.use(express.static('public'));
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'BookStore Distributed API berjalan'
    });
});

app.use('/customers', customerRoutes);
app.use('/products', bookRoutes);
app.use('/orders', orderRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
