import './App.css';
import CurrencyProvider from './Context/CurrencyProvider';
import CurrencySelector from './Components/CurrencySelector';
import ProductPrice from './Components/ProductPrice';


function App() {
   return (
    <>
      <CurrencyProvider>

        <h1 className="heading">Currency Converter </h1>
        <CurrencySelector />
        <div className = 'div2'>
          <p className = 'para'>Products:</p>
          <ProductPrice PriceinUSD = {100} />
          <ProductPrice PriceinUSD = {49.9} />
          <ProductPrice PriceinUSD = {246.95} />
          <p className = 'para2'>Exchange rate: 1 USD = 0.9 EUR</p>
        </div>
      </CurrencyProvider>
    
    </>
  )
}

export default App
