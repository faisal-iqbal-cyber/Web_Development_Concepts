const mongoose = require('mongoose');

const buyerSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  cnic: { type: String, required: true },
  province: { type: String, required: true },
  phoneNumber: { type: String, required: true }, 
  city: { type: String, required: true },
  streetNo: { type: String, required: true }, 
  houseNo: { type: String, required: true },
  postalCode: { type: String, required: true }, 
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, 
});

const Buyer = mongoose.model('Buyer', buyerSchema);
module.exports = Buyer;