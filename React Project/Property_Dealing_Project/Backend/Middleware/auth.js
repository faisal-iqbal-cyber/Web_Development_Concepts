const jwt = require('jsonwebtoken');
const User = require('../Models/userModel');

const auth = async (req, res, next) => {
  try {
    const bearerHeader = req.headers['authorization'];
    if (!bearerHeader || !bearerHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Token not provided' });
    }

    const token = bearerHeader.split(' ')[1]; 

    const decoded = jwt.verify(token, process.env.JWT_SECRET ); 

    console.log('Decoded token:', decoded);
    req.user = { userId: decoded.userId };
    next();
  } catch (error) {
    console.error('Auth middleware error:', error.message);
    res.status(403).json({ message: 'Invalid or expired token' });
  }
};

module.exports = auth;
