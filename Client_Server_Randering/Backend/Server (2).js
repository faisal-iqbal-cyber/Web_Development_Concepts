const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const RentingPropertyRoute = require('./Routes/RentingPropertyRoute');
const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.set('view engine', 'ejs');

mongoose.connect('mongodb://localhost:27017/PropertyDealingSystem')
  .then(() => {
    console.log("MongoDB connected successfully.");
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:8080`);
    });
  })
  .catch((err) => console.log(err));

app.use('/api',RentingPropertyRoute)

app.get('/api/RentingProperty', (req, res) => {
  res.render('RentingProperty'); // This will load views/delete.ejs
});
app.get('/api/delete', (req, res) => {
  res.render('delete'); // This will load views/delete.ejs
});

app.get('/api/update', (req, res) => {
  res.render('update');
});

