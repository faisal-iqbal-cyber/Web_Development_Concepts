const mongoose = require('mongoose');

const RentingPropertySchema = mongoose.Schema({
  Name: String,
  RegistrationID: String,
  Location: String,
  Province: String,
  District: String,
  City: String,
  Street: String,
  House: String,
  PostalCode: String,
  Type: String,
  UnitArea: String,
  Stories: String,
  Bedrooms: String,
  Washrooms: String,
  Amenties: [String],
  MinPrice: Number,
  MaxPrice: Number,
  Status: String,
  CurrentlyLiving: String,
  Carport: String
});

const RentingProperty = mongoose.model('RentingProperty', RentingPropertySchema);
module.exports = RentingProperty;
