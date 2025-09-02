import React from 'react';
import { useCurrency } from './CurrencyContext';

const ProductPrice = ({ priceUSD }) => {
  const { currency, convert } = useCurrency();
  const convertedPrice = convert(priceUSD);
  const symbol = currency === "USD" ? "$" : "€";

  return (
   <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '60px' }}>
  <p className="fs-5 fw-bold text-success mb-0">
    Price: {symbol}{convertedPrice.toFixed(2)}
  </p>
</div>
  );
};

export default ProductPrice;
