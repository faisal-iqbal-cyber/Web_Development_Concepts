const rentingProperty = require('../Models/rentingProperty');
const mongoose = require('mongoose');
exports.getRentingProperties = async (req, res) => {
  try {
    const { unitArea, propertyType, location } = req.query;
    const query = {};
    if (unitArea) query.unitArea = unitArea;
    if (propertyType) query.propertyType = propertyType;
    if (location) {
      query.$or = [
        { province: location },
        { district: location },
        { city: location },
      ];
    }
   
    const properties = await rentingProperty.find(query);
    res.status(200).json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching renting properties', error: error.message });
  }
};
exports.createRentingProperty = async (req, res) => {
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
      minPrice,
      maxPrice,
      currentlyLiving,
      status,
      carPort,
      exteriorImageUrls,
      interiorImageUrls,
      sellerId
    } = req.body;

    const newProperty = await rentingProperty.create(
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
      minPrice,
      maxPrice,
      currentlyLiving,
      status,
      carPort,
      exteriorImageUrls,
      interiorImageUrls  ,
      sellerId    
      })

      res.status(201).json({
        message: 'Property added successfully',propertyId: newProperty._id
      })
  } 
  
  catch (error) {
    res.status(500).json({ message: 'Could not add property', error: error.message });
  }
};

exports.addExteriorImages = async (req, res) => {
  const { propertyId, exteriorImageUrls } = req.body;

  try {
    await rentingProperty.findOneAndUpdate(
      { _id: propertyId },
      { $set: { exteriorImageUrls } }
    );
    res.status(200).json({ message: 'Exterior images added successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Could not add exterior images', error: error.message });
  }
};

exports.addInteriorImages = async (req, res) => {
  const { propertyId, interiorImageUrls } = req.body;

  try {
    await rentingProperty.findOneAndUpdate(
      { _id: propertyId },
      { $set: { interiorImageUrls } }
    );
    res.status(200).json({ message: 'Interior images added successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Could not add interior images', error: error.message });
  }
};