import React, {useState, useContext} from 'react';
import CurrencyContext from '../Context/CurrencyContext';
import './ProductPrice.css'

function ProductPrice({PriceinUSD}){
    const {currency , convert} = useContext(CurrencyContext)
    const convertedPrice = convert(PriceinUSD).toFixed(2);
    let symbol = '';
        if (currency === 'USD') {
            symbol = '$';
        } 
        else {
            symbol = '€';
        }

 return (
     <div className = 'product'>
        <h5 className = 'heading1'>Price:</h5>
        <p className = 'para1'>
            {symbol }{convertedPrice}
        </p>

    </div>
  )
}


export default ProductPrice