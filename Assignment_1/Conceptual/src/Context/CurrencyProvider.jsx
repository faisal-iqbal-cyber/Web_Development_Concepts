import React, { useState } from "react";
import CurrencyContext from "./CurrencyContext";

const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState("USD");

  const toggleCurrency = (newCurrency) => {
    if (newCurrency === "USD" || newCurrency === "EUR") {
      setCurrency(newCurrency);
    }
  };

  const convert = (value) => {
    if (currency === "USD") {
      return value;
    } 
    else if (currency === "EUR") {
      return value * 0.9;
    }
    return value;
  };

  return (
    <CurrencyContext.Provider value={{ currency, toggleCurrency, convert }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export default CurrencyProvider;
