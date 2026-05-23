const pool = require('../config/db');

const addProject = async (req, res) => {
    try {
        const profileId = req.user.profile_id;
        const { title, description, repoUrl, liveUrl, isPrivate } = req.body;

        if (!title || !description) {
            return res.status(400).json({ message: 'Назва та опис є обов\'язковими' });
        }

        const result = await pool.query(
            'INSERT INTO projects (profile_id, title, description, repo_url, live_url, is_private) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [profileId, title, description, repoUrl, liveUrl, isPrivate || false]
        );

        res.status(201).json({ message: 'Проєкт успішно додано', project: result.rows[0] });
    } catch (error) {
        console.error('Помилка додавання проєкту:', error.message);
        res.status(500).json({ error: 'Внутрішня помилка сервера' });
    }
};

module.exports = { addProject };