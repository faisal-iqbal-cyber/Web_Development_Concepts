const Product=require('../models/productmodel');
const mongoose = require('mongoose');

exports.getAllProducts= async (req,res)=>{
  try{

    const product= await Product.find({});
    if(product){
       res.json(product);
    }else{
      res.status(404).json({message:"Product not found!"})
    }
  
  }
  catch(error){
      res.status(500).json({message:"Server Issue Error!"})
  }
}

exports.getElementById= async (req,res)=>{
  try{
    const {id}=req.params;
    const product= await Product.findById(id);
    if(product){
       res.json(product);
    }else{
      res.status(404).json({message:"Product id not Found!"})
    }
  }
  catch(error){
      res.status(500).json({message:"Server Issue Error!"})
  }
}