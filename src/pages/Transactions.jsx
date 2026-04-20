import React, { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';

const Transactions = () => {
  const { transactions, deleteTransaction } = useContext(FinanceContext);

  return (
    <div style={{ padding: '20px' }}>
      <h2>History</h2>
      {transactions.map(t => (
        <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #ddd' }}>
          <span>{t.title} ({t.category})</span>
          <span style={{ color: t.type === 'income' ? 'green' : 'red' }}>₹{t.amount}</span>
          <button onClick={() => deleteTransaction(t.id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Transactions;