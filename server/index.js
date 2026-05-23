require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./config/db');

// Імпорт маршрутів
const developerRoutes = require('./routes/developerRoutes');
const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const projectRoutes = require('./routes/projectRoutes');
const reviewRoutes = require('./routes/reviewRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Підключення ендпоінтів API
app.use('/api/developers', developerRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/reviews', reviewRoutes);

app.get('/', async (req, res) => {
    try {
        const dbResult = await pool.query('SELECT NOW()');
        res.json({
            message: 'Сервер Prepired API успішно працює!',
            db_status: 'База даних підключена!',
            db_time: dbResult.rows[0].now
        });
    } catch (error) {
        res.status(500).json({ message: 'З базою даних щось не так', error: error.message });
    }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущено на порту ${PORT}`);
});