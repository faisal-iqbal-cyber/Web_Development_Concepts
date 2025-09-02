const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
name:{type:String},
image:{type:String},
description:{type:String},
brand:{type:String},
category:{type:String},
price:{type:Number},
countInstock:{type:Number},
ratings:{type:Number},
numReviews:{type:Number}
})
const Product =mongoose.model('Products',productSchema)
module.exports = Product