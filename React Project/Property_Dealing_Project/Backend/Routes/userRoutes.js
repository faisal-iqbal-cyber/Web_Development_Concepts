const express = require('express');
const router = express.Router();
const userController = require('../Controllers/userControl');
const auth = require('../Middleware/auth');

router.post('/signup', userController.signup);
router.get('/users', userController.getUsers);
router.post('/login', userController.login);
router.post('/logout', userController.logout);
router.post('/update-password', auth, userController.updatePassword);

module.exports = router;
