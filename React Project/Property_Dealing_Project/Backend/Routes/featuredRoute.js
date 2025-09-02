const express = require('express')
const featuredControl = require('../Controllers/featuredControl')
const router = express.Router()

router.post('/featureProperty', featuredControl.featuredDetails)

module.exports = router