const express = require('express');
const router = express.Router();
const { addProject } = require('../controllers/projectController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, addProject);

module.exports = router;