const sellingProperty = require('../models/sellingProperty');
const mongoose = require('mongoose');

exports.createSellingProperty = async (req, res) => {
  try {
    const {
      name,
      id,
      province,
      district,
      city,
      streetNumber,
      houseNumber,
      postalCode,
      propertyType,
      unitArea,
      stories,
      amenities,
      beds,
      washrooms,
      price,
      currentlyLiving,
      status,
      carPort
    } = req.body;

    await sellingProperty.create(
      {
      name,
      id,
      province,
      district,
      city,
      streetNumber,
      houseNumber,
      postalCode,
      propertyType,
      unitArea,
      stories,
      amenities,
      beds,
      washrooms,
      price,
      currentlyLiving,
      status,
      carPort        
      })

      res.status(201).json({
        message: 'Property added successfully',
      })
  } 
  
  catch (error) {
    res.status(500).json({ message: 'Could not add property', error: error.message });
  }
};