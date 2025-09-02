import React from 'react';
import { useCurrency } from './CurrencyContext';

const CurrencySelector = () => {
  const { currency, toggleCurrency } = useCurrency();

  return (
    <div className="d-inline-block">
      <label htmlFor="currencySelect" className="form-label me-2"><strong>Select Currency:</strong></label>
      <select
        id="currencySelect"
        className="form-select d-inline-block w-auto"
        value={currency}
        onChange={(e) => toggleCurrency(e.target.value)}
      >
        <option value="USD">USD ($)</option>
        <option value="EUR">EUR (€)</option>
      </select>
    </div>
  );
};

export default CurrencySelector;
