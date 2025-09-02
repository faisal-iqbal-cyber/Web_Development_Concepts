const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
const app=express();
const PORT=8080;
const route =require('./routes/productroute');

mongoose.connect('mongodb://localhost:27017/Proshop')
.then(()=>console.log(`Mongodb is connected!`))
.catch((error)=>console.log(error))

app.use(cors());
app.use(express.json());

app.use('/api',route);

app.listen(PORT,()=>{
    console.log(`Server is running on PORT ${PORT}`);
})