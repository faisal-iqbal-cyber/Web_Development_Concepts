const Transaction = require('../Models/transactionModel');
const mongoose = require('mongoose');

exports.transactionDetails = async (req, res) => {
  try {
    console.log('Received transaction data:', req.body);
    const {buyerId, propertyId, role, sellerId , cardName, cardNum, expireMM, expireYY, cvc, mobileNumber, payment, purpose, method} = req.body;
    const newTransaction = await Transaction.create(
      {
        buyerId,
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
        sellerId,
        role
      }

      
  )
  res.status(201).json({ message: 'Property featured successfully', featured: newTransaction });
  } 
  
  catch (error) {
    console.error('Error in transaction:', error); 
    res.status(500).json({ message: 'Could not complete transaction', error: error.message });
  }
};
