const mongoose = require('mongoose');
const Favorite = require('../Models/FavoriteModel');

exports.addFavorite = async (req, res) => {
  try {
    const {
      propertyId,
      status,
      unitArea,
      propertyType,
      location,
      price,
      image,
    } = req.body;

  
    if (!propertyId || !status || !unitArea || !propertyType || !location || !price || !image) {
      console.log(propertyId,status,unitArea,propertyType,location,price,image)
      return res.status(400).json({ message: 'All fields are required' });
    }

    
    if (!mongoose.isValidObjectId(propertyId)) {
      return res.status(400).json({ message: 'Invalid propertyId' });
    }

 
    const userId = req.user.userId;

 
    const existingFavorite = await Favorite.findOne({ userId, propertyId });
    if (existingFavorite) {
      return res.status(400).json({ message: 'Property already in favorites' });
    }

    const favorite = new Favorite({
      userId,
      propertyId,
      status,
      unitArea,
      propertyType,
      location,
      price,
      image,
    });

    await favorite.save();
    res.status(201).json({ message: 'Property added to favorites' });
  } catch (error) {
    console.error('Error adding favorite:', error.message, error.stack);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};
exports.getFavorites = async (req, res) => {
  try {
    const userId = req.user.userId;
    console.log('Fetching favorites for user:', userId);

    const favorites = await Favorite.find({ userId });
    res.status(200).json(favorites);
  } catch (error) {
    console.error('Error fetching favorites:', error.message, error.stack);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

exports.removeFavorite = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const userId = req.user.userId;

    if (!mongoose.isValidObjectId(propertyId)) {
      return res.status(400).json({ message: 'Invalid propertyId' });
    }

    const favorite = await Favorite.findOneAndDelete({ userId, propertyId });
    if (!favorite) {
      return res.status(404).json({ message: 'Favorite not found' });
    }

    res.status(200).json({ message: 'Property removed from favorites' });
  } catch (error) {
    console.error('Error removing favorite:', error.message, error.stack);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};