const express = require('express')
const transactionControl = require('../Controllers/transactionControl')
const router = express.Router()

router.post('/transactionCreate', transactionControl.transactionDetails)

module.exports = router