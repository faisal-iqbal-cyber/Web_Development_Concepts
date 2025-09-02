const express =require('express');
const productController=require('../controllers/productControl');
const router=express.Router();

router.get('/products',productController.getAllProducts);
router.get('/product/:id',productController.getElementById);

module.exports=router;
