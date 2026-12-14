
const { shard1, shard2, shard3 } = require('../config/database');

// Pemetaan asli berdasarkan ID modulo 3
function getShardById(id) {
    const numberId = Number(id);

    if (!Number.isSafeInteger(numberId) || numberId <= 0) {
        throw new Error('ID harus berupa bilangan bulat positif');
    }

    const remainder = numberId % 3;

    if (remainder === 1) {
        return shard1;
    }

    if (remainder === 2) {
        return shard2;
    }

    return shard3;
}

module.exports = {
    getShardById
};
