const express = require('express')
const router = express.Router()
const sellingPropertyController = require('../controllers/sellingPropertyControl')

router.post('/sellingProperty', sellingPropertyController.createSellingProperty)

module.exports = router