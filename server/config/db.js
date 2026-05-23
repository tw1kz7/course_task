const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
});

// Перевірка підключення до пулу
pool.on('connect', () => {
    console.log('Успішно підключено до пулу PostgreSQL');
});

pool.on('error', (err) => {
    console.error('Помилка пулу PostgreSQL:', err);
});

module.exports = pool;