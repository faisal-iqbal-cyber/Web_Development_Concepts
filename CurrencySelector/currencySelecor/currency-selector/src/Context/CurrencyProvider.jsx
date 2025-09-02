import React,{useState} from 'react'
import CurrencyContext from './CurrencyContext'
const CurrencyProvider=({children})=> {
    const [currency,setCurrency]=useState('USD');
    function toggleCurrency(newCurrency){
        if(newCurrency=="USD"||newCurrency=="EUR"){
            setCurrency(newCurrency)
        }
    }
    function convert(value){
        if(currency=="USD"){
            return value;
        }else if(currency=="EUR"){
            return value*0.9;
        }

    }
  return (
    <div>
        <CurrencyContext.Provider value={{currency,toggleCurrency,convert}}>
            {children}
        </CurrencyContext.Provider>
    </div>
  )
}

export default CurrencyProvider