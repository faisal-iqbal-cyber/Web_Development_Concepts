const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');

const app=express();
const PORT=8080;

app.use(cors());

app.set('view engine', 'ejs');

const route = require('./routes/productroute');

mongoose.connect('mongodb://localhost:27017/Proshop')
.then(()=>console.log("Mongodb is connected"))
.catch((error)=>console.log(error))

app.get('/Login',(req,res)=>{
    const arr1={
        name:"Faisal Iqbal",
        password:221370186,
        email:"faisalilaqat321@gmail.com"
    }
    res.render('Login',arr1)
})

app.get('/Register',(req,res)=>{
    const arr2={
        name:"Faisal Iqbal",
        password:221370186,
        email:"faisalilaqat321@gmail.com",
        gender:"Male"
    }
    res.render('Register',arr2)
})

app.listen(PORT,()=>{
    console.log(`Server is Working on PORT ${PORT}`);
})



