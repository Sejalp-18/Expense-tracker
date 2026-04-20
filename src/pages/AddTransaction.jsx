import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { FinanceContext } from '../context/FinanceContext';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';

// Validation Schema
const schema = yup.object().shape({
  title: yup.string().required("Enter a title for this transaction"),
  amount: yup.number().typeError("Enter a valid amount").positive("Must be greater than 0").required(),
  category: yup.string().required(),
  type: yup.string().required(),
  date: yup.string().required()
});

const AddTransaction = () => {
  const { addTransaction } = useContext(FinanceContext);
  const navigate = useNavigate();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { 
      type: 'expense', 
      date: new Date().toISOString().split('T')[0],
      category: 'Food'
    }
  });

  const onSubmit = (data) => {
    addTransaction(data);
    toast.success("Transaction recorded successfully!");
    // Slight delay so the user sees the success toast before redirecting
    setTimeout(() => navigate('/transactions'), 1500);
  };

  return (
    <div style={pageWrapper}>
      <ToastContainer position="top-center" autoClose={2000} hideProgressBar theme="colored" />
      
      <div className="glass-card" style={formCardStyle}>
        <header style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={iconCircle}>💸</div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', margin: '10px 0 5px 0' }}>New Entry</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: '500' }}>Track your income and spending</p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Title Input */}
          <div style={inputGroup}>
            <label style={labelStyle}>TRANSACTION TITLE</label>
            <input 
              {...register("title")} 
              placeholder="e.g., Starbucks Coffee" 
              className="elite-input"
            />
            {errors.title && <span style={errorTextStyle}>{errors.title.message}</span>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            {/* Amount Input */}
            <div style={inputGroup}>
              <label style={labelStyle}>AMOUNT (₹)</label>
              <input 
                type="number" 
                {...register("amount")} 
                placeholder="0.00" 
                className="elite-input"
              />
              {errors.amount && <span style={errorTextStyle}>{errors.amount.message}</span>}
            </div>

            {/* Type Toggle */}
            <div style={inputGroup}>
              <label style={labelStyle}>TYPE</label>
              <select {...register("type")} className="elite-input">
                <option value="expense">Expense ↘️</option>
                <option value="income">Income ↗️</option>
              </select>
            </div>
          </div>

          {/* Category Selection */}
          <div style={inputGroup}>
            <label style={labelStyle}>CATEGORY</label>
            <select {...register("category")} className="elite-input">
              <option value="Food">🍔 Food & Dining</option>
              <option value="Transport">🚗 Transport & Travel</option>
              <option value="Shopping">🛍️ Shopping</option>
              <option value="Entertainment">🎬 Entertainment</option>
              <option value="Salary">💰 Salary / Business</option>
              <option value="Bills">📑 Bills & Utilities</option>
              <option value="Other">✨ Miscellaneous</option>
            </select>
          </div>

          {/* Date Picker */}
          <div style={inputGroup}>
            <label style={labelStyle}>DATE</label>
            <input type="date" {...register("date")} className="elite-input" />
          </div>

          {/* Submit Button */}
          <button type="submit" style={submitBtnStyle}>
            Confirm Transaction
          </button>
        </form>
      </div>
    </div>
  );
};

//{...register("date")} 

// --- ELITE STYLES (In-file for convenience) ---

const pageWrapper = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '40px 20px',
  minHeight: '80vh'
};

const formCardStyle = {
  width: '100%',
  maxWidth: '480px',
  padding: '40px',
};

const iconCircle = {
  width: '60px',
  height: '60px',
  background: 'var(--primary-gradient)',
  borderRadius: '50%',
  display: 'grid',
  placeItems: 'center',
  fontSize: '1.8rem',
  margin: '0 auto',
  boxShadow: '0 8px 16px rgba(99, 102, 241, 0.3)'
};

const inputGroup = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px'
};

const labelStyle = {
  fontSize: '0.7rem',
  fontWeight: '800',
  color: '#94a3b8',
  letterSpacing: '1px',
  paddingLeft: '4px'
};

const errorTextStyle = {
  color: '#f43f5e',
  fontSize: '0.75rem',
  fontWeight: '600',
  marginTop: '2px'
};

const submitBtnStyle = {
  background: 'var(--primary-gradient)',
  color: 'white',
  padding: '16px',
  borderRadius: '14px',
  border: 'none',
  fontSize: '1rem',
  fontWeight: '700',
  cursor: 'pointer',
  marginTop: '10px',
  boxShadow: '0 10px 20px -5px rgba(99, 102, 241, 0.4)',
  transition: 'transform 0.2s ease'
};

export default AddTransaction;