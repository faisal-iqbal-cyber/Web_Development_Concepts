const User = require('../Models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.signup = async (req, res) => {
  try {
    const { fname, lname, email, password, role } = req.body;
   
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('Email already exists:', email);
      return res.status(400).json({ error: 'Email already exists' });
    }

    const hashed = await bcrypt.hash(password, 8);
    const user = new User({
      fname,
      lname,
      email,
      password: hashed,
      role
    });

    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Signup error:', error.name, error.message, error.stack);
    res.status(500).json({ error: `Server error during signup: ${error.message}` });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({}, '-password');
    res.status(200).json(users);
  } 
  catch (error) {
    console.error('Fetch users error:', error.name, error.message, error.stack);
    res.status(500).json({ error: `Server error during fetching users: ${error.message}` });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (!user.password) {
      return res.status(500).json({ error: 'User password not set in database' });
    }

    try {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ error: 'Invalid password' });
      }
    } catch (bcryptError) {
      console.error('Bcrypt compare error:', bcryptError.message, bcryptError.stack);
      return res.status(500).json({ error: `Password verification error: ${bcryptError.message}` });
    }

    const token = jwt.sign(
      { userId: user._id, username: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.status(200).json({ token, role: user.role });
  } catch (error) {
    console.error('Login error:', error.name, error.message, error.stack);
    res.status(500).json({ error: `Server error during login: ${error.message}` });
  }
};

exports.logout = async (req, res) => {
  res.status(200).json({ message: 'User logged out successfully' });
};

exports.updatePassword = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userId = req.user?.userId; 

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email, _id: userId });
    if (!user) {
      return res.status(404).json({ error: 'User not found or unauthorized' });
    }

    const hashed = await bcrypt.hash(password, 8);
    user.password = hashed;
    await user.save();

    res.status(200).json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error('Update password error:', error.name, error.message, error.stack);
    res.status(500).json({ error: `Server error during password update: ${error.message}` });
  }
};