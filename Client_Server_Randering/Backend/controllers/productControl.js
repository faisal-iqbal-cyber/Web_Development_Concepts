const Product = require('../models/productmodel');
const mongoose = require('mongoose');

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Products not found', error: error.message });
  }
};

exports.getProductById = async (req, res) => {
 
};
