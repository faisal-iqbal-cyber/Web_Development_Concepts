const express = require('express');
const fs = require('fs');
const { products } = require('./products');
const app = express();
const PORT = 8080;

const multer = require('multer');
const upload = multer(); // no storage = memory only, fine for text fields
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Get all products as JSON
app.get('/api/product', (req, res) => {
  res.json(products);
});

// Get all products as simple HTML
app.get('/products', (req, res) => {
  const htmlFor = products
    .map(product => `<li>The Product ${product.name} has price ${product.price}</li>`)
    .join('');
  const html = `<ul>${htmlFor}</ul>`;
  res.send(html);
});

// Get a specific product by ID
app.get('/product/:id', (req, res) => {
  const id = req.params.id;
  const foundProduct = products.find(
    product => product._id === id || product._id === parseInt(id)
  );

  if (foundProduct) {
    res.json(foundProduct);
  } else {
    res.status(404).json({ message: 'Product not Found!' });
  }
});

// Add a new product
app.post('./api/newproduct',(req,res)=>{
  const body=req.body;
  const newProduct={
    ...body,
    _id:(products.length+1).toString()
  }
  products.push(newProduct);
  const filecontent=`module.exports={product:${JSON.stringify(products,null,2)}}`
  fs.writeFile('./products.js',filecontent,(err)=>{
    if (err){
      res.status(500).json({message:"Failed to Add Product!"})
    }else{
      res.status(201).json({message:"Product added Successfully!",product:newProduct})
    }
  })
})

// Delete a product by ID
app.delete('/api/product/:id', (req, res) => {
  const id = req.params.id;

  // Always compare as string
  const index = products.findIndex(product => product._id === id);

  if (index === -1) {
    return res.status(404).json({ msg: 'Product not found!' });
  }

  const deletedProduct = products.splice(index, 1)[0];

  // Write updated array back to file
  const fileContent = `module.exports = { products: ${JSON.stringify(products, null, 2)} }`;

  fs.writeFile('./products.js', fileContent, (err) => {
    if (err) {
      return res.status(500).json({ msg: 'Failed to delete product from file.' });
    }
    res.json({ msg: 'Product deleted successfully!', product: deletedProduct });
  });
});

// Update a product by ID
app.put('/api/product/:id', upload.none(), (req, res) => {
  const id = req.params.id;
  const updatedFields = req.body;

  // Find the index of the product
  const index = products.findIndex(product => product._id === id);

  if (index === -1) {
    return res.status(404).json({ msg: 'Product not found!' });
  }

  // Update the found product with new fields
  products[index] = {
    ...products[index],
    ...updatedFields,
  };

  // Save updated array back to file
  const fileContent = `module.exports = { products: ${JSON.stringify(products, null, 2)} }`;

  fs.writeFile('./products.js', fileContent, (err) => {
    if (err) {
      return res.status(500).json({ msg: 'Failed to update product in file.' });
    }
    res.json({ msg: 'Product updated successfully!', product: products[index] });
  });
});



// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at PORT ${PORT}`);
});
