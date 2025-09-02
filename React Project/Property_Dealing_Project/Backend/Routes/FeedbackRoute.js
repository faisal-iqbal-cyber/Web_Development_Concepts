const express = require('express');
const router = express.Router();
const { submitFeedback } = require('../Controllers/FeedbackControl');

router.post('/feedback', submitFeedback);

module.exports = router;
