const mongoose = require('mongoose')

const transactionSchema = new mongoose.Schema({
buyerId:{type:String},
propertyId: {type: mongoose.Schema.Types.ObjectId,ref: 'Property', required: true,},
sellerId: {type: mongoose.Schema.Types.ObjectId,ref: 'User'},
role: {type: String,required: true,enum : ['buyer' , 'seller']},
cardName:{type:String},
cardNum:{type:Number},
expireMM:{type:String},
expireYY:{type:String},
cvc:{type:Number},
mobileNumber:{type:Number},
payment:{type:Number , required : true},
purpose:{type:String , required : true},
method:{type:String ,  enum : ['bank' , 'mobile']},
}, {timestamps: true})
const Transaction = mongoose.model('Transaction',transactionSchema)
module.exports = Transaction;