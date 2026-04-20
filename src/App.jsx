import React from 'react';

//BrowserRouter as Router: This is the "Engine" that enables URL navigation (e.g., changing from / to /analytics).
//Routes & Route: These act like a "Switchboard," deciding which component to show based on the URL.
//NavLink: A special version of a link that knows if it is "active" (useful for highlighting the button of the page you are currently on).
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';

//This is the context wrapper you created. By putting it here, the entire app gets access to the financial data.
import { FinanceProvider } from './context/FinanceContext';

// Pages
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import AddTransaction from './pages/AddTransaction';
import Analytics from './pages/Analytics';
import Budget from './pages/Budget';

function App() {
  return (
    <FinanceProvider>
      <Router>

        <nav className="floating-nav">
          <div className="nav-logo-container">
            <span style={{ fontSize: '1.4rem' }}>💎</span>
            <span>FinanceFlow</span>
          </div>

          <div className="nav-links">
            <NavLink to="/" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              Dashboard
            </NavLink>
            <NavLink to="/transactions" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              History
            </NavLink>
            <NavLink to="/analytics" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              Analytics
            </NavLink>
            <NavLink to="/add" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              + Add
            </NavLink>
            <NavLink to="/budget" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              Settings
            </NavLink>
          </div>
        </nav>

        <div style={{ marginTop: '20px' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/budget" element={<Budget />} />
            <Route path="/add" element={<AddTransaction />} />
          </Routes>
        </div>
      </Router>
    </FinanceProvider>
  );
}

export default App;