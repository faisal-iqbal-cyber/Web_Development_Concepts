const express = require('express');
const router = express.Router();
const sellingPropertyController = require('../Controllers/sellingPropertyControl');
const SellingProperty = require('../Models/sellingProperty');

router.get('/selling-property', sellingPropertyController.getSellingProperties);
router.post('/sell-property', sellingPropertyController.createSellingProperty);
router.post('/add-exterior-images', sellingPropertyController.addExteriorImages);
router.post('/add-interior-images', sellingPropertyController.addInteriorImages);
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