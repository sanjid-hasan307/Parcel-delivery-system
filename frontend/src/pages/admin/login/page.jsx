import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { notifySuccess, notifyError } from '../../../utils/toast';
import loginImage from '../../../assets/logo.png';
import '../../../styles/LoginPage.css';

const AdminLoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/api/admin/login', { username, password });
      notifySuccess('Admin login successful');
      localStorage.setItem('adminInfo', JSON.stringify(data));
      navigate('/admin/dashboard');
    } catch (error) {
      notifyError(error.response.data.message);
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-card">
        <div className="login-image-section">
          <img src={loginImage} alt="Admin Login" />
        </div>
        <div className="login-form-section">
          <h1>Admin Login</h1>
          <p>Access the administration panel.</p>
          <div className="login-form-box">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="login-button">Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;