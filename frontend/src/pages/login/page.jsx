import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { notifySuccess, notifyError } from '../../utils/toast';
import loginImage from '../../assets/login.jpg';
import '../../styles/LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/api/users/login', { email, password });
      notifySuccess('Login successful');
      localStorage.setItem('userInfo', JSON.stringify(data));

      if (data.role === 'sender') {
        navigate('/sender/dashboard');
      } else if (data.role === 'traveler') {
        navigate('/traveler/dashboard');
      } else {
        
      }
    } catch (error) {
      notifyError(error.response.data.message);
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-card">
        <div className="login-image-section">
          <img src={loginImage} alt="Parcel Delivery" />
        </div>
        <div className="login-form-section">
          <h1>CarryWave Delivery Platform</h1>
          <p>Your trusted partner for fast and secure parcel delivery.</p>
          <div className="login-form-box">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="login-button">Login</button>
            </form>
            <p className="signup-link">
              Don't have an account? <Link to="/register">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;