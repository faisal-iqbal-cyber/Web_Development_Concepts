const mongoose = require('mongoose')

const featuredSchema = new mongoose.Schema({
    propertyId: {type: mongoose.Schema.Types.ObjectId,ref: 'Property', required: true,},
    sellerId: {type: mongoose.Schema.Types.ObjectId,ref: 'User',required: true,},
    role: {type: String,required: true,enum: ['seller', 'buyer']},
    cardName:{type:String},
    cardNum:{type:Number},
    expireMM:{type:String},
    expireYY:{type:String},
    cvc:{type:Number},
    mobileNumber:{type:Number},
    payment:{type:Number},
    purpose:{type:String},
    method:{type:String},
    featurePurpose:{type:String}
    }, {timestamps: true})
    const Featured = mongoose.model('Featured',featuredSchema)
    module.exports = Featured;