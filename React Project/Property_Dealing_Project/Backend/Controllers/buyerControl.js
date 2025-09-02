const Buyer = require('../Models/buyerModel');
const mongoose = require('mongoose');

exports.buyerDetails = async (req, res) => {
  try {
    const {firstName, lastName, email, cnic, province, phoneNumber, city, streetNo, houseNo, postalCode} = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({ message: 'Unauthorized: No user ID found' });
    }
    const newBuyer = await Buyer.create(
      {
          firstName,
          lastName,
          email,
          cnic,
          province,
          phoneNumber,
          city,
          streetNo,
          houseNo,
          postalCode,
          userId,
         
      }

      
  )
  res.status(201).json({ message: 'Buyer registered successfully', buyerId: newBuyer._id });
  } 
  
  catch (error) {
    res.status(500).json({ message: 'Could not add buyer', error: error.message });
  }
};