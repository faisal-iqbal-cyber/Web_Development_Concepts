
const express = require('express')
const sellerControl = require('../Controllers/sellerControl')
const router = express.Router()

router.post('/sellerDetails', sellerControl.sellerDetails)


module.exports = router
