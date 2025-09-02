const GetInTouch = require('../Models/GetInTouchModel')


const submitForm = async (req, res) => {
  try {
    const { fullname, phone, email, enquiry, message } = req.body;

    if (!fullname || !phone || !email || !enquiry || !message) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    const contact = new GetInTouch({
      fullname,
      phone,
      email,
      enquiry,
      message
    });

    await contact.save();

  res.status(201).json({ message: 'Form submitted successfully!' });
  } catch (error) {
    console.error('Error saving contact form:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  submitForm
};
