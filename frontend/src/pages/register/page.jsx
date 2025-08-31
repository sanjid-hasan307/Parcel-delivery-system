import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { notifySuccess, notifyError } from '../../utils/toast';
import registerImage from '../../assets/register.jpg';
import '../../styles/RegisterPage.css';

const RegisterPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    gender: 'male',
    dateOfBirth: '',
    phoneNumber: '',
    email: '',
    nid: '',
    role: 'sender',
    password: '',
    confirmPassword: '',
  });
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      notifyError('Passwords do not match');
      return;
    }
    try {
      await axios.post('/api/users/register', formData);
      notifySuccess('OTP sent to your email');
      setStep(2);
    } catch (error) {
      notifyError(error.response.data.message);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/api/users/verify-otp', {
        email: formData.email,
        otp,
      });
      notifySuccess('Registration successful');
      navigate('/');
    } catch (error) {
      notifyError(error.response.data.message);
    }
  };

  return (
    <div className="register-page-container">
      <div className="register-card">
        <div className="register-image-section">
          <img src={registerImage} alt="Parcel Delivery" />
        </div>
        <div className="register-form-section">
          <h1>Create an Account</h1>
          <div className="register-form-box">
            {step === 1 && (
              <form onSubmit={handleRegister}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" name="firstName" onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" name="lastName" onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Gender</label>
                    <select name="gender" onChange={handleChange} required>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Date of Birth</label>
                    <input type="date" name="dateOfBirth" onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="text" name="phoneNumber" onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" name="email" onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>NID</label>
                    <input type="text" name="nid" onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Role</label>
                    <select name="role" onChange={handleChange} required>
                      <option value="sender">Sender</option>
                      <option value="traveler">Traveler</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Password</label>
                    <input type="password" name="password" onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Confirm Password</label>
                    <input type="password" name="confirmPassword" onChange={handleChange} required />
                  </div>
                </div>
                <button type="submit" className="register-button">Register</button>
              </form>
            )}
            {step === 2 && (
              <form onSubmit={handleVerifyOtp}>
                <div className="form-group">
                  <label>Enter OTP</label>
                  <input type="text" name="otp" value={otp} onChange={(e) => setOtp(e.target.value)} required />
                </div>
                <button type="submit" className="register-button">Verify OTP</button>
              </form>
            )}
            <p className="login-link">
              Already have an account? <Link to="/">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
