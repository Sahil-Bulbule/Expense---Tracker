import React, { useState } from "react";
import { auth } from "./firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import './index.css';
import './Login.css';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    // Client-side validation
    if (!email) {
      setError("Email address is required.");
      return;
    }
    if (!password) {
      setError("Password is required.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        localStorage.setItem('current_pwd', password);
      } else {
        if (!firstName || !lastName) {
          setError("First and Last name are required.");
          return;
        }
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCred.user, { displayName: `${firstName} ${lastName}` });
        localStorage.setItem('current_pwd', password);
      }
    } catch (err) {
      // Human-readable error messages
      console.log(err.code);
      switch(err.code) {
        case 'auth/invalid-email':
          setError('Please enter a valid email address.');
          break;
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          setError('Incorrect email or password.');
          break;
        case 'auth/email-already-in-use':
          setError('This email is already registered. Please log in.');
          break;
        case 'auth/weak-password':
          setError('Password is too weak. Use at least 6 characters.');
          break;
        case 'auth/network-request-failed':
          setError('Network error. Please check your internet connection.');
          break;
        default:
          setError(err.message);
      }
    }
  };

  return (
    <div className="main-container">
      <div className="auth-card">

        {/* <!-- LEFT SIDE --> */}
        <div className="auth-left">
          <h2 className="auth-title">{isLogin ? 'WELCOME BACK' : 'CREATE ACCOUNT'}</h2>

          <form className="auth-form" onSubmit={handleSubmit}>
            {!isLogin && (
              <div style={{ display: 'flex', gap: '16px' }}>
                <input 
                  type="text" 
                  placeholder="First Name" 
                  className="auth-input" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <input 
                  type="text" 
                  placeholder="Last Name" 
                  className="auth-input" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            )}
            <input 
              type="email" 
              placeholder="Email Address" 
              className="auth-input" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input 
              type="password" 
              placeholder="Password" 
              className="auth-input" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            
            {error && (
              <p style={{ color: '#ff4d4d', fontSize: '13px', margin: '4px 0', textAlign: 'left', width: '100%' }}>
                {error}
              </p>
            )}

            <button type="submit" className="auth-btn">
              {isLogin ? 'LOGIN' : 'SIGN UP'}
            </button>
          </form>

          <p className="auth-switch">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span onClick={() => { setIsLogin(!isLogin); setError(""); }}>
              {isLogin ? 'Sign Up' : 'Login'}
            </span>
          </p>
        </div>

        {/* <!-- RIGHT SIDE --> */}
        <div className="auth-right">
          <div className="gif-border">
            <img 
              src="https://cdn.dribbble.com/userupload/23113429/file/original-85f9b8ed853ea8f23e36f5eef3d9d27a.gif" 
              alt="animation"
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;