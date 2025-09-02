const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  userExpRating: { type: Number, required: true , min : 1 , max :5 },
  paymentRating: { type: Number, required: true , min : 1 , max :5},
  feedback: { type: String, required: true },
  sellerId: {type: mongoose.Schema.Types.ObjectId,ref: 'User'},
  buyerId : {type : String},
  role: {type: String,required: true,enum: ['seller', 'buyer'], }
} , {timestamps: true});

const Feedback = mongoose.model('Feedback', feedbackSchema);
module.exports = Feedback;
