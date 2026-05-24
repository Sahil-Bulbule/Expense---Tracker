import React, { createContext, useState, useEffect, useContext } from 'react';

export const CurrencyContext = createContext();

const currencyRates = {
  INR: { symbol: '₹', rate: 1 },
  USD: { symbol: '$', rate: 1 / 83.0 },
  EUR: { symbol: '€', rate: 1 / 90.0 },
  PKR: { symbol: '₨', rate: 3.33 },
};

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState('INR');

  useEffect(() => {
    const saved = localStorage.getItem('userCurrency');
    if (saved && currencyRates[saved]) {
      setCurrency(saved);
    }
  }, []);

  const changeCurrency = (newCurr) => {
    if (currencyRates[newCurr]) {
      setCurrency(newCurr);
      localStorage.setItem('userCurrency', newCurr);
    }
  };

  const formatCurrency = (amount) => {
    const rateInfo = currencyRates[currency];
    const converted = amount * rateInfo.rate;
    
    // Format without the built-in currency symbol, prepend custom symbol
    const formatted = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Math.abs(converted));

    return amount < 0 ? `-${rateInfo.symbol}${formatted}` : `${rateInfo.symbol}${formatted}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, changeCurrency, formatCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
