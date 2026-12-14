
const express = require('express');
const router = express.Router();

const { storeOrder } = require('../controllers/order.controller');

router.post('/', storeOrder);

module.exports = router;
