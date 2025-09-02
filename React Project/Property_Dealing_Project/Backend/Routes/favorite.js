const express = require('express');
const router = express.Router();
const favoriteController = require('../Controllers/FavoriteControl');
const auth = require('../Middleware/auth');

router.post('/', auth, favoriteController.addFavorite);

router.get('/', auth, favoriteController.getFavorites);

router.delete('/:propertyId', auth, favoriteController.removeFavorite);

module.exports = router;