
const mysql = require('mysql2/promise');

const commonConfig = {
    host: '127.0.0.1',
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

const shard1 = mysql.createPool({
    ...commonConfig,
    port: 3307,
    database: 'bookstore_shard1'
});

const shard2 = mysql.createPool({
    ...commonConfig,
    port: 3308,
    database: 'bookstore_shard2'
});

const shard3 = mysql.createPool({
    ...commonConfig,
    port: 3309,
    database: 'bookstore_shard3'
});

// Jumlah shard yang digunakan untuk benchmark
const shardCount = Number(process.env.SHARD_COUNT || 3);

if (![1, 2, 3].includes(shardCount)) {
    throw new Error('SHARD_COUNT harus bernilai 1, 2, atau 3');
}

const activeShards = [
    shard1,
    shard2,
    shard3
].slice(0, shardCount);

module.exports = {
    shard1,
    shard2,
    shard3,
    activeShards,
    shardCount
};
