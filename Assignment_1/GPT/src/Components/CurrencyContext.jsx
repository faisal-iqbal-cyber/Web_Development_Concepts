import React, { createContext, useState, useContext } from 'react';

const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState("USD");

  const toggleCurrency = (newCurrency) => {
    setCurrency(newCurrency);
  };

  const convert = (valueInUSD) => {
    return currency === "USD" ? valueInUSD : valueInUSD * 0.9;
  };

  return (
    <CurrencyContext.Provider value={{ currency, toggleCurrency, convert }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
