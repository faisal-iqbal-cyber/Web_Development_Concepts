const express = require('express');
const router = express.Router();
const { submitForm } = require('../Controllers/GetInTouchControl');

router.post('/GetInTouch', submitForm);

module.exports = router;
