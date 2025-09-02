const express = require('express');
const RentingPropertyController = require('../Controller/RentingPropertyController');
const router = express.Router();

router.post('/RentingProperty', RentingPropertyController.RentingPropertyDetails);

router.post('/delete', RentingPropertyController.deleteProperty);

router.put('/update', RentingPropertyController.deleteProperty);


module.exports = router;
