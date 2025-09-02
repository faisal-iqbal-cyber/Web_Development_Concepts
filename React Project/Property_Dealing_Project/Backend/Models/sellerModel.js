const mongoose = require('mongoose');

const sellerSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  cnic: { type: String, required: true },
  province: { type: String, required: true },
  purpose: { type: String, required: true },
  phoneNumber: { type: String, required: true }, 
  city: { type: String, required: true },
  streetNo: { type: String, required: true },
  houseNo: { type: String, required: true }, 
  postalCode: { type: String, required: true }, 
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
});

const Seller = mongoose.model('Seller', sellerSchema);
module.exports = Seller;