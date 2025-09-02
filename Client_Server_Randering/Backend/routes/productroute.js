const express =require('express')
const productControl = require('../controllers/productControl')
const router = express.Router()

router.get('/products',productControl.getAllProducts)


module.exports =router