const mongoose = require('mongoose');

const getInTouchSchema = new mongoose.Schema({
  fullname: {type: String, required: true},
  phone: {type: String,required: true},
  email: {type: String,required: true},
  enquiry: {type: String,enum: ['buy', 'sell', 'rent'], required: true},
  message: {type: String,required: true},
  createdAt: {type: Date,default: Date.now}
});

const GetInTouch = mongoose.model('GetInTouch', getInTouchSchema ,'GetInTouch');

module.exports = GetInTouch;
