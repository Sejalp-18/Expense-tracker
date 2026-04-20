//Central Bank

import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

// 1. Create the Context object : : Creates a "data cloud" that floats above your components.
export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  // 2. State for transactions and budget
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_data');
    return saved ? JSON.parse(saved) : [];
  });

  const [budget, setBudget] = useState(50000);

  useEffect(() => {
    localStorage.setItem('finance_data', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (data) => {
    const newEntry = { ...data, id: uuidv4() };
    setTransactions((prev) => [newEntry, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <FinanceContext.Provider value={{ transactions, budget, setBudget, addTransaction, deleteTransaction }}>
      {children}
    </FinanceContext.Provider>
  );
};