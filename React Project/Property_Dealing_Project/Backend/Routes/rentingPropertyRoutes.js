const express = require('express');
const router = express.Router();
const rentingPropertyController = require('../Controllers/rentingPropertyControl');
const RentingProperty = require('../Models/rentingProperty'); 

router.get('/rent-property', rentingPropertyController.getRentingProperties);
router.post('/rent-property', rentingPropertyController.createRentingProperty);
router.post('/add-exterior-images', rentingPropertyController.addExteriorImages);
router.post('/add-interior-images', rentingPropertyController.addInteriorImages);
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