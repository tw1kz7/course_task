const pool = require('../config/db');
const jwt = require('jsonwebtoken');

const getAllDevelopers = async (req, res) => {
    try {
        const query = `
            SELECT 
                p.id,
                p.first_name || ' ' || p.last_name AS name,
                p.avatar_url AS "avatarUrl",
                p.bio AS description,
                p.job_status AS status,
                COALESCE(ARRAY_AGG(s.name) FILTER (WHERE s.name IS NOT NULL), '{}') AS skills
            FROM profiles p
            LEFT JOIN projects pr ON p.id = pr.profile_id
            LEFT JOIN project_skills ps ON pr.id = ps.project_id
            LEFT JOIN skills s ON ps.skill_id = s.id
            GROUP BY p.id, p.first_name, p.last_name, p.avatar_url, p.bio, p.job_status;
        `;
        const result = await pool.query(query);
        res.json(result.rows);
    } catch (error) {
        console.error('Помилка отримання списку розробників:', error.message);
        res.status(500).json({ error: 'Внутрішня помилка сервера' });
    }
};

const getDeveloperById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id) || id === 'undefined' || id === 'null') {
            return res.status(400).json({ error: 'Некоректний ідентифікатор профілю' });
        }

        let requesterProfileId = null;
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            if (token && token !== 'null' && token !== 'undefined') {
                try {
                    const decoded = jwt.verify(token, process.env.JWT_SECRET);
                    requesterProfileId = decoded.profile_id;
                } catch (err) {
                }
            }
        }

        const query = `
            SELECT 
                p.id AS profile_id,
                p.first_name || ' ' || p.last_name AS name,
                p.avatar_url AS "avatarUrl",
                p.bio AS description,
                p.job_status AS status,
                pr.id AS "projectId",
                pr.title AS "projectTitle",
                pr.description AS "projectDescription",
                pr.repo_url AS "repoUrl",
                pr.live_url AS "liveUrl",
                pr.is_private AS "isPrivate",
                COALESCE(ARRAY_AGG(s.name) FILTER (WHERE s.name IS NOT NULL), '{}') AS skills
            FROM profiles p
            LEFT JOIN projects pr ON p.id = pr.profile_id
            LEFT JOIN project_skills ps ON pr.id = ps.project_id
            LEFT JOIN skills s ON ps.skill_id = s.id
            WHERE p.id = $1
            GROUP BY 
                p.id, p.first_name, p.last_name, p.avatar_url, p.bio, p.job_status, 
                pr.id, pr.title, pr.description, pr.repo_url, pr.live_url, pr.is_private;
        `;

        const result = await pool.query(query, [parseInt(id)]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Розробника не знайдено' });
        }

        const developer = result.rows[0];

        if (developer.isPrivate && parseInt(developer.profile_id) !== parseInt(requesterProfileId)) {
            developer.projectId = null;
            developer.projectTitle = null;
            developer.projectDescription = null;
            developer.repoUrl = null;
            developer.liveUrl = null;
        }

        res.json(developer);
    } catch (error) {
        console.error('Помилка отримання профілю розробника:', error.message);
        res.status(500).json({ error: 'Внутрішня помилка сервера' });
    }
};

module.exports = {
    getAllDevelopers,
    getDeveloperById
};