const express = require('express');
const mongoose = require('mongoose');
const app = express();
const cors = require('cors');
const dotenv = require('dotenv');
const auth = require('./Middleware/auth');
const userRoute = require('./Routes/userRoutes');
const sellerRoute = require('./Routes/sellerRoutes');
const buyerRoute = require('./Routes/buyerRoutes');
const feedbackRoute = require ('./Routes/FeedbackRoute')
const GetinTouchRoute = require('./Routes/GetInTouchRoute')
const rentPropertyRoute = require('./Routes/rentingPropertyRoutes')
const sellPropertyRoute = require('./Routes/sellingPropertyRoutes')
const featuredRoute = require('./Routes/featuredRoute')
const transactionRoute = require('./Routes/transactionRoute')
const favoriteRoutes = require('./Routes/favorite');
// app.js or server.js
const sellingPropertyRoutes = require('./Routes/sellingPropertyRoutes');
const rentingPropertyRoutes = require('./Routes/rentingPropertyRoutes');



dotenv.config();
console.log('JWT_SECRET loaded:', !!process.env.JWT_SECRET);

app.use(cors());
app.use(express.json());

const PORT = 8080;

mongoose.connect('mongodb://localhost:27017/PropertyDealingSystem')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB connection error:', err));

app.use('/api', userRoute); 
app.use('/api', GetinTouchRoute); 
app.use('/api', feedbackRoute); 
app.use('/api/selling-property', sellPropertyRoute)
app.use('/api/renting-property', rentPropertyRoute) 
app.use('/seller', auth, sellerRoute);
app.use('/buyer', auth, buyerRoute); 
app.use('/feature', featuredRoute);
app.use('/transaction', transactionRoute);
app.use('/api/selling-property', sellingPropertyRoutes);
app.use('/api/renting-property', rentPropertyRoute);
app.use('/api/favorites', favoriteRoutes);



app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});