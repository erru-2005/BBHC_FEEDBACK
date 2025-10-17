const express = require('express');
const router = express.Router();
const { register, getByEmail } = require('../controllers/user.controller');

router.post('/register', register);
router.get('/:email', getByEmail);

module.exports = router;


