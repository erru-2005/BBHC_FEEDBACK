const express = require('express');
const router = express.Router();
const { create, list } = require('../controllers/post.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.post('/', authenticate, create);
router.get('/', list);

module.exports = router;


