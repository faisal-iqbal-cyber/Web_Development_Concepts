import { useState } from 'react'
import './App.css'
import CurrencyProvider from './Context/CurrencyProvider'
import CurrencySelector from './Components/CurrencySelector'
import ProductPrice from './Components/ProductPrice'
function App() {
  return (
    <>
    <CurrencyProvider>
      <CurrencySelector/>
      <ProductPrice priceInUSD={100}/>
      <ProductPrice priceInUSD={34.99}/>
      <ProductPrice priceInUSD={45.99}/>
    </CurrencyProvider>

      
    </>
  )
}

export default App
