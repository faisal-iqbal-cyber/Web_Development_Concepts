import React from 'react';
import { CurrencyProvider } from './Components/CurrencyContext';
import CurrencySelector from './Components/CurrencySelector';
import ProductPrice from './Components/ProductPrice';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const App = () => {
  return (
    <div className='d0'>
      <h1 className='heading'>Currency Context</h1>
      <CurrencyProvider>
      <div className="d1 container py-5">
        <h2 className="mb-4 text-center text-primary">🌍 Product Store</h2>
        <div className="mb-4 text-center">
          <CurrencySelector />
        </div>
        <hr />
        <h3 className="mt-5 mb-3">Products</h3>
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card text-center shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">Product A</h5>
                <ProductPrice priceUSD={100} />
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card text-center shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">Product B</h5>
                <ProductPrice priceUSD={49.99} />
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card text-center shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">Product C</h5>
                <ProductPrice priceUSD={199.99} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </CurrencyProvider>
    </div>
    
  );
};

export default App;
