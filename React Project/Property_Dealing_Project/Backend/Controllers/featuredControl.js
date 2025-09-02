const Featured = require('../Models/featuredModel');
const mongoose = require('mongoose');

exports.featuredDetails = async (req, res) => {
  try {
    console.log('Received featured data:', req.body);
    const {propertyId,sellerId , role ,  cardName, cardNum, expireMM, expireYY, cvc, mobileNumber, payment, purpose, method, featurePurpose} = req.body;
    const newFeatured = await Featured.create(
      {
        propertyId,
        cardName,
        cardNum,
        expireMM,
        expireYY,
        cvc,
        mobileNumber,
        payment,
        purpose,
        method,
        featurePurpose,
        sellerId , 
        role
      }

      
  )
  res.status(201).json({ message: 'Property featured successfully', featured: newFeatured });
  } 
  
  catch (error) {
    console.error('Error featuring property:', error); 
    res.status(500).json({ message: 'Could not feature property', error: error.message });
  }
};
