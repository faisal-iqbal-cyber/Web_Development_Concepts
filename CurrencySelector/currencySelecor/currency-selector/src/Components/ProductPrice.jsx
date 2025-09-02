import React,{useContext} from 'react'
import CurrencyContext from '../Context/CurrencyContext'
function ProductPrice({priceInUSD}) {
    const {currency,convert}=useContext(CurrencyContext)
    const convertPrice=convert(priceInUSD).toFixed(2)
    let symbol='';
    if (currency=="USD"){
        symbol= "$"
    }else if(currency=="EUR"){
        symbol= "€"
    }
  return (
    <div>
        <h1>{symbol} {convertPrice}</h1>
    </div>
  )
}

export default ProductPrice