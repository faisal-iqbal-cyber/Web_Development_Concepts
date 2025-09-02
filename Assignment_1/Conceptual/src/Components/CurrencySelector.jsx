import React, {useState, useContext} from 'react'
import CurrencyContext from "../Context/CurrencyContext";
import './CurrencySelector.css'


function CurrencySelector(){
    const {currency , toggleCurrency} = useContext(CurrencyContext)
  
  const handleChange = (e)=>{
    toggleCurrency(e.target.value);
  }
  
  
    return (
    <div className= 'div1'>
        <form>
            <label className = "form-label">
                Select Currency:
            </label>
            <select
                className="form-select"
                value={currency}
                onChange={handleChange}
            >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
            </select>
        </form>
    </div>
  )
}

export default CurrencySelector