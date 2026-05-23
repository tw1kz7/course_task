const express = require('express');
const router = express.Router();
const { addReview, getProjectReviews } = require('../controllers/reviewController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, addReview);
router.get('/project/:projectId', getProjectReviews);

module.exports = router;