const Seller = require('../Models/sellerModel');

exports.sellerDetails = async (req, res) => {
  try {
    console.log('Received seller data:', req.body);
    const { firstName, lastName, email, cnic, province, purpose, phoneNumber, city, streetNo, houseNo, postalCode } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({ message: 'Unauthorized: No user ID found' });
    }

    const newSeller = await Seller.create({
      firstName,
      lastName,
      email,
      cnic,
      province,
      purpose,
      phoneNumber,
      city,
      streetNo,
      houseNo,
      postalCode,
      userId,
    });

    res.status(201).json({ message: 'Seller registered successfully', sellerId: newSeller._id });
  } catch (error) {
    console.error('Error saving seller:', error);
    res.status(500).json({ message: 'Could not add seller', error: error.message });
  }
};