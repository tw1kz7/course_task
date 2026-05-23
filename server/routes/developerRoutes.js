const express = require('express');
const router = express.Router();
const { getAllDevelopers, getDeveloperById } = require('../controllers/developerController');

router.get('/', getAllDevelopers);
router.get('/:id', getDeveloperById);

module.exports = router;