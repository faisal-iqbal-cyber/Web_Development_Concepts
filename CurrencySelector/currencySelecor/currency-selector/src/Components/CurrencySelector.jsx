import React,{useContext} from 'react'
import CurrencyContext from '../Context/CurrencyContext'
function CurrencySelector() {
    const {currency,toggleCurrency}=useContext(CurrencyContext);
  return (
    <div>
        <h1>Currency Converter</h1>
        <div>
            <select name="list" id="list" value={currency} onChange={(e)=>toggleCurrency(e.target.value)} >
                <option value="">---Select Currency---</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
            </select>
        </div>
    </div>
  )
}

export default CurrencySelector