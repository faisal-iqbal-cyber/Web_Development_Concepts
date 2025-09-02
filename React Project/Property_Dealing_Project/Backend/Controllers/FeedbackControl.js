const Feedback = require('../Models/FeedbackModel');

const submitFeedback = async (req, res) => {
  try {
    const { userExpRating, paymentRating, feedback, buyerId  , role , sellerId} = req.body;

    if (!userExpRating || !paymentRating || !feedback ) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    const newFeedback = new Feedback({
      userExpRating,
      paymentRating,
      feedback,
      buyerId,
      sellerId,
      role
    });

    await newFeedback.save();
    res.status(201).json({ message: 'Feedback submitted successfully!' });
  } catch (err) {
    console.error('Error submitting feedback:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
};

module.exports = { submitFeedback };
