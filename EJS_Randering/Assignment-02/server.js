const express = require('express');
const mongoose = require('mongoose')
const cors = require('cors');
const sellPropertyRoute = require('./routes/sellingPropertyRoutes')

const PORT = 8080
const app = express()

mongoose.connect('mongodb://localhost:27017/PropertyDealingSystem')
.then(()=>{console.log("mongodb connected")
    app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`)
})
})
.catch((err)=>{console.log(err)})

app.set('view engine', 'ejs') 
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static('./public'))
app.use(cors());

app.use('/property', sellPropertyRoute)

app.get('/property/sellingProperty', (req,res)=>{
  res.render('sellingProperty')
})
