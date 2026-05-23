const express = require('express');
const router = express.Router();
const { changeJobStatus } = require('../controllers/profileController');
const authMiddleware = require('../middleware/authMiddleware');

router.patch('/status', authMiddleware, changeJobStatus);

module.exports = router;