const express=require('express');
const products=require('./products');
const app=express();
const PORT=8080;

app.get('/api/products',(req,res)=>{
    res.json(products)
})

app.get('/products',(req,res)=>{
    const htmlFor=products.map(product=> `<li> The Product ${product.name} having Price $ ${product.price}</li>`)
    const html=`<ul>${htmlFor}</ul>`;
    res.send(htmlFor)
})

app.listen(PORT,()=>{
    console.log(`Server is running at https:// ${PORT}`);

})