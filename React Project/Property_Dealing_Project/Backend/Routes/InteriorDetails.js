const express = require('express');
const router = express.Router();
const SellingProperty = require('../Models/sellingProperty'); 
const RentingProperty = require('../Models/rentingProperty');

router.get('/:id', async (req, res) => {
  try {
    const property = await SellingProperty.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
    try {
      const property = await RentingProperty.findById(req.params.id);
      if (!property) {
        return res.status(404).json({ message: 'Property not found' });
      }
      res.json(property);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

module.exports = router;