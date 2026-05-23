const pool = require('../config/db');

const addReview = async (req, res) => {
    try {
        const { projectId, commentText } = req.body;
        const authorId = req.user.profile_id;

        if (!projectId || !commentText) {
            return res.status(400).json({ message: 'Усі поля обов\'язкові' });
        }

        const result = await pool.query(
            'INSERT INTO reviews (project_id, author_id, comment_text) VALUES ($1, $2, $3) RETURNING *',
            [projectId, authorId, commentText]
        );

        res.status(201).json({ message: 'Відгук додано', review: result.rows[0] });
    } catch (error) {
        console.error('Помилка додавання відгуку:', error.message);
        res.status(500).json({ error: 'Внутрішня помилка сервера' });
    }
};

const getProjectReviews = async (req, res) => {
    try {
        const { projectId } = req.params;
        const result = await pool.query(`
            SELECT r.id, r.comment_text, r.created_at, 
                   p.first_name || ' ' || p.last_name AS author_name
            FROM reviews r
            JOIN profiles p ON r.author_id = p.id
            WHERE r.project_id = $1
            ORDER BY r.created_at DESC
        `, [projectId]);

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: 'Помилка отримання відгуків' });
    }
};

module.exports = { addReview, getProjectReviews };