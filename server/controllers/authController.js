const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
    try {
        const { email, password, role, firstName, lastName } = req.body;

        const userExists = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userExists.rows.length > 0) {
            return res.status(400).json({ message: 'Користувач з таким email вже існує' });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        await pool.query('BEGIN');

        const newUser = await pool.query(
            'INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3) RETURNING id, email, role',
            [email, passwordHash, role || 'developer']
        );

        const userId = newUser.rows[0].id;

        await pool.query(
            'INSERT INTO profiles (user_id, first_name, last_name, job_status) VALUES ($1, $2, $3, $4)',
            [userId, firstName, lastName, 'В активному пошуку']
        );

        await pool.query('COMMIT');
        res.status(201).json({ message: 'Реєстрація успішна', user: newUser.rows[0] });
    } catch (error) {
        await pool.query('ROLLBACK');
        console.error('Помилка реєстрації:', error.message);
        res.status(500).json({ error: 'Внутрішня помилка сервера' });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const userResult = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userResult.rows.length === 0) {
            return res.status(400).json({ message: 'Неправильний email або пароль' });
        }

        const user = userResult.rows[0];
        const validPassword = await bcrypt.compare(password, user.password_hash);
        if (!validPassword) {
            return res.status(400).json({ message: 'Неправильний email або пароль' });
        }

        const profileResult = await pool.query('SELECT id FROM profiles WHERE user_id = $1', [user.id]);
        const profileId = profileResult.rows.length > 0 ? profileResult.rows[0].id : null;

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role, profile_id: profileId },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({ token, user: { id: user.id, email: user.email, role: user.role, profile_id: profileId } });
    } catch (error) {
        console.error('Помилка логіну:', error.message);
        res.status(500).json({ error: 'Внутрішня помилка сервера' });
    }
};

module.exports = { register, login };