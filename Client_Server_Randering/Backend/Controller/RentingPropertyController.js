const RentingPropertyModel = require('../Models/RentingPropertModel');

exports.RentingPropertyDetails = async (req, res) => {
  try {
    console.log('Renting Property Details:', req.body);

    const {
      name, id, province, district, city,
      streetNumber, houseNumber, postalCode,
      propertyType, unitArea, stories, beds,
      washrooms, amenities, minPrice, maxPrice,
      currentlyLiving, status, carPort
    } = req.body;

    const RentingProperty = await RentingPropertyModel.create({
      Name: name,
      RegistrationID: id,
      Province: province,
      Location: district,
      District: district,
      City: city,
      Street: streetNumber,
      House: houseNumber,
      PostalCode: postalCode,
      Type: propertyType,
      UnitArea: unitArea,
      Stories: stories,
      Bedrooms: beds,
      Washrooms: washrooms,
      Amenties: Array.isArray(amenities) ? amenities : [amenities],
      MinPrice: minPrice,
      MaxPrice: maxPrice,
      Status: status,
      CurrentlyLiving: currentlyLiving,
      Carport: carPort
    });

    res.status(201).json({ message: "Property Registered Successfully!", Property: RentingProperty });

  } catch (error) {
    console.log("Error in Registration!", error);
    res.status(500).json({ message: "Could not Register the property", error: error.message });
  }
};

exports.deleteProperty = async (req, res) => {
  const regID = req.body.registrationID;

  try {
    const result = await RentingPropertyModel.deleteOne({ RegistrationID: regID });
    if (result.deletedCount > 0) {
      res.send('Property deleted successfully.');
    } else {
      res.send('No property found with that Registration ID.');
    }
  } catch (err) {
    res.status(500).send('Error deleting property.');
  }
};
exports.updateProperty = async (req, res) => {
  const regID = req.body.registrationID;

  // Get the new values from the form
  const updatedData = {
    Name: req.body.name,
    Location: req.body.location,
    Province: req.body.province,
    District: req.body.district,
    City: req.body.city,
    Street: req.body.street,
    House: req.body.house,
    PostalCode: req.body.postalCode
  };

  try {
    const result = await RentingPropertyModel.updateOne(
      { RegistrationID: regID }, // Filter by Registration ID
      { $set: updatedData }      // Update with new data
    );

    if (result.modifiedCount > 0) {
      res.send("Property updated successfully.");
    } else {
      res.send("No property found or no changes made.");
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating property.");
  }
};



