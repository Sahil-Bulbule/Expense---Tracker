import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../AuthContext';
import { useCurrency } from '../CurrencyContext';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import './Navbar.css';

const Navbar = ({ theme, setTheme, setCurrentPage }) => {
  const { user } = useContext(AuthContext);
  const { currency, changeCurrency } = useCurrency();
  const [scrolled, setScrolled] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const userEmail = user?.email || "guest@example.com";
  const namePart = userEmail.split('@')[0];
  const userName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
  const userInitial = userName.charAt(0).toUpperCase();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <>
      <nav className={`navbar glass ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <div className="navbar-brand fade-in-left">
            <div className="logo-wrapper">
              <svg className="logo-icon" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="logo-text">Expense<span className="logo-highlight">Tracker</span></span>
            </div>
          </div>

          <div className="navbar-actions fade-in-right">
            <button className="theme-toggle-btn" onClick={toggleTheme}>
              <div className="toggle-switch">
                <div className={`toggle-knob ${theme}`}>
                  {theme === 'light' ? '🌙' : '☀️'}
                </div>
              </div>
            </button>

            <div className="profile-dropdown">
              <button 
                className="profile-btn"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
              >
                <div className="profile-avatar">
                  <span>{userInitial}</span>
                </div>
              </button>
              
              <div className={`dropdown-menu ${isProfileOpen ? 'open' : ''}`}>
                <div className="dropdown-header">
                  <div className="dropdown-avatar">{userInitial}</div>
                  <div className="dropdown-info">
                    <h4>{userName}</h4>
                    <p>{userEmail}</p>
                  </div>
                </div>
                <div className="dropdown-divider"></div>
                <button className="dropdown-item" onClick={() => { setCurrentPage('profile'); setIsProfileOpen(false); }}>
                  <span>👤</span> Profile Settings
                </button>
                <div className="dropdown-item" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <span>💵 Currency</span>
                  <select 
                    value={currency} 
                    onChange={(e) => changeCurrency(e.target.value)}
                    style={{ background: 'transparent', color: 'inherit', border: '1px solid var(--border)', borderRadius: '4px', padding: '2px 4px', outline: 'none', cursor: 'pointer' }}
                  >
                    <option value="INR" style={{color: '#000'}}>₹ INR</option>
                    <option value="USD" style={{color: '#000'}}>$ Dollar</option>
                    <option value="EUR" style={{color: '#000'}}>€ Euro</option>
                    <option value="PKR" style={{color: '#000'}}>₨ Pak</option>
                  </select>
                </div>
                <button className="dropdown-item" onClick={() => { 
                   setCurrentPage('dashboard'); 
                   setIsProfileOpen(false);
                   setTimeout(() => {
                     document.querySelector('.right-column')?.scrollIntoView({behavior: 'smooth'}); 
                   }, 100);
                }}>
                  <span>📊</span> Reports
                </button>
                <div className="dropdown-divider"></div>
                <button 
                  className="dropdown-item logout"
                  onClick={() => signOut(auth)}
                >
                  <span>🚪</span> Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      {isProfileOpen && (
        <div className="dropdown-overlay" onClick={() => setIsProfileOpen(false)} />
      )}
    </>
  );
};

export default Navbar;