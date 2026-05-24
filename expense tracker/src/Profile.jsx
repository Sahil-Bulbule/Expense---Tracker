import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import './Login.css';

const Profile = ({ setCurrentPage }) => {
  const { user } = useContext(AuthContext);
  const [pwd, setPwd] = useState("");

  useEffect(() => {
    setPwd(localStorage.getItem('current_pwd') || "Not Available");
  }, []);

  const email = user?.email || "";
  let firstName = "";
  let lastName = "";
  
  if (user?.displayName) {
    const parts = user.displayName.split(' ');
    firstName = parts[0] || "";
    lastName = parts.slice(1).join(' ') || "";
  } else {
    firstName = email.split('@')[0] || "User";
  }

  const initial = firstName.charAt(0).toUpperCase();

  return (
    <div className="main-container" style={{ minHeight: '80vh', padding: '0', background: 'transparent' }}>
      <div className="auth-card" style={{ width: '380px', height: 'auto', flexDirection: 'column', padding: '36px', borderRadius: '28px', background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', margin: '0 auto', border: '1px solid var(--border)' }}>
        
        <button 
          onClick={() => setCurrentPage('dashboard')} 
          style={{ alignSelf: 'flex-start', background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}
        >
          &larr; Back
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '40px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', color: '#fff', fontWeight: 'bold', marginBottom: '12px', boxShadow: '0 8px 20px rgba(59,130,246,0.3)' }}>
            {initial}
          </div>
          <h2 className="auth-title" style={{ margin: '0', fontSize: '1.5rem', textAlign: 'center', color: 'var(--text-primary)' }}>My Profile</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <div className="profile-field" style={{ flex: 1 }}>
              <label style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '6px' }}>First Name</label>
              <input type="text" className="auth-input" value={firstName} readOnly style={{ padding: '12px 14px', fontSize: '14px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
            </div>
            <div className="profile-field" style={{ flex: 1 }}>
              <label style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Last Name</label>
              <input type="text" className="auth-input" value={lastName} readOnly style={{ padding: '12px 14px', fontSize: '14px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
            </div>
          </div>

          <div className="profile-field">
            <label style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Email Address</label>
            <input type="email" className="auth-input" value={email} readOnly style={{ padding: '12px 14px', fontSize: '14px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
          </div>
          
          <div className="profile-field">
            <label style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Password</label>
            <input type="text" className="auth-input" value={pwd} readOnly style={{ padding: '12px 14px', fontSize: '14px', letterSpacing: '1px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
