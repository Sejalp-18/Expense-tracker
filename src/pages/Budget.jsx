import React, { useContext, useState } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { toast, ToastContainer } from 'react-toastify';

const Budget = () => {
  const { budget, setBudget } = useContext(FinanceContext);
  const [newBudget, setNewBudget] = useState(budget);

  const handleUpdate = () => {
    setBudget(Number(newBudget));
    toast.success("Monthly budget updated!");
  };

  return (
    <div style={{ padding: '20px', background: 'white', borderRadius: '12px' }}>
      <ToastContainer />
      <h2>Settings</h2>
      <div style={{ marginTop: '20px' }}>
        <label style={{ display: 'block', marginBottom: '10px' }}>Set Monthly Budget (₹)</label>
        <input 
          type="number" 
          value={newBudget} 
          onChange={(e) => setNewBudget(e.target.value)}
          style={{ padding: '10px', width: '200px', borderRadius: '5px', border: '1px solid #ddd' }}
        />
        <button 
          onClick={handleUpdate}
          style={{ marginLeft: '10px', padding: '10px 20px', background: '#48bb78', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          Update
        </button>
      </div>
    </div>
  );
};

export default Budget;