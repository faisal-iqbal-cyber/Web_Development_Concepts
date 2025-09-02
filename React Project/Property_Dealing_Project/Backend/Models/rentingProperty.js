const mongoose = require('mongoose');

const rentingPropertySchema = new mongoose.Schema({
name: {type: String, required: true},
id: {type: String, required: true},
province:{type: String, default: 'Punjab'},
district:{type: String, required: true},
city:{type: String, default: 'Lahore'},
streetNumber:{type: String, required: true},
houseNumber:{type: String, required: true},
postalCode:{type: String, required: true},
propertyType:{type: String, required: true},
unitArea:{type: String, required: true},
stories:{type: String, required: true},
amenities: [{type: String}],
beds:{type: String, required: true},
washrooms:{type: String, required: true},
minPrice:{type: String, required: true},
maxPrice:{type: String, required: true},
currentlyLiving:{type: String, required: true},
status:{type: String, required: true},
carPort:{type: String, required: true},
sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
exteriorImageUrls: [{ type: String }],
interiorImageUrls: [{ type: String }]
}, {timestamps: true})

module.exports = mongoose.model('RentingProperty', rentingPropertySchema)