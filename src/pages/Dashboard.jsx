import React from 'react';
import { useTransactions } from '../hooks/useTransactions';

const Dashboard = () => {
  const { totalIncome, totalExpenses, balance, budgetStatus } = useTransactions(); //custom hook (

  return (
    //header
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '20px' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: '800', letterSpacing: '-1px' }}>Financial Pulse</h1>
        <p style={{ color: '#64748b', fontWeight: '500' }}>Welcome back, here's your current standing.</p>
      </header>

      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
        <div className="glass-card" style={{ padding: '30px', background: 'var(--primary-gradient)', color: 'white', gridColumn: 'span 1' }}>
          <p style={{ opacity: 0.8, fontSize: '0.9rem', fontWeight: '600' }}>Available Balance</p>
          <h2 style={{ fontSize: '2.8rem', margin: '10px 0' }}>₹{balance.toLocaleString()}</h2>
          <div style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.2)', padding: '5px 12px', borderRadius: '20px', display: 'inline-block' }}>
            Active Account
          </div>
        </div>

        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ width: '50px', height: '50px', background: '#ecfdf5', borderRadius: '15px', display: 'grid', placeItems: 'center', fontSize: '1.5rem' }}>↗️</div>
            <div>
              <p style={{ margin: 0, color: '#64748b', fontSize: '0.8rem', fontWeight: '700' }}>INCOME</p>
              <h3 style={{ margin: 0, color: '#059669' }}>+ ₹{totalIncome.toLocaleString()}</h3>
            </div>
          </div>


          <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ width: '50px', height: '50px', background: '#fff1f2', borderRadius: '15px', display: 'grid', placeItems: 'center', fontSize: '1.5rem' }}>↘️</div>
            <div>
              <p style={{ margin: 0, color: '#64748b', fontSize: '0.8rem', fontWeight: '700' }}>EXPENSES</p>
              <h3 style={{ margin: 0, color: '#e11d48' }}>- ₹{totalExpenses.toLocaleString()}</h3>
            </div>
          </div>
        </div>
      </div>


      <div className="glass-card" style={{ marginTop: '30px', padding: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '15px' }}>
          <h3 style={{ margin: 0, fontWeight: '700' }}>Monthly Limit</h3>
          <span style={{ fontSize: '1.2rem', fontWeight: '800', color: budgetStatus > 90 ? '#e11d48' : '#6366f1' }}>{budgetStatus}%</span>
        </div>
        <div style={{ height: '14px', background: '#e2e8f0', borderRadius: '20px', overflow: 'hidden' }}>
          <div style={{ 
            width: `${Math.min(budgetStatus, 100)}%`, 
            height: '100%', 
            background: 'var(--primary-gradient)',
            boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)',
            transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)' 
          }} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;