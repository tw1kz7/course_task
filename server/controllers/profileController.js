const pool = require('../config/db');

const changeJobStatus = async (req, res) => {
    try {
        const profileId = req.user.profile_id;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ message: 'Статус не може бути порожнім' });
        }

        const result = await pool.query(
            'UPDATE profiles SET job_status = $1 WHERE id = $2 RETURNING id, job_status',
            [status, profileId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Профіль не знайдено' });
        }

        res.json({ message: 'Статус успішно оновлено', profile: result.rows[0] });
    } catch (error) {
        console.error('Помилка оновлення статусу:', error.message);
        res.status(500).json({ error: 'Внутрішня помилка сервера' });
    }
};

module.exports = { changeJobStatus };