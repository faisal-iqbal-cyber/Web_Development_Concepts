const express = require('express')
const buyerControl = require('../Controllers/buyerControl')

const router = express.Router()

router.post('/buyerDetails', buyerControl.buyerDetails)

module.exports = router