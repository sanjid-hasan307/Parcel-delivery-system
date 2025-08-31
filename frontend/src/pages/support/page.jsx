import React, { useState } from 'react';
import axios from 'axios';
import { notifySuccess, notifyError } from '@/utils/toast';
import '@/styles/SupportPage.css';

const SupportPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post('/api/support', formData);
      notifySuccess('Your support request has been submitted successfully!');
      setFormData({
        name: '',
        email: '',
        phoneNumber: '',
        message: '',
      });
    } catch (error) {
      notifyError(error.response.data.message || 'Failed to submit support request.');
    }
  };

  return (
    <div className="support-page-container">
      <div className="support-card">
        <div className="support-image-section">
          <img src="/support.jpg" alt="Support" />
        </div>
        <div className="support-form-section">
          <h1 className="support-title">Contact Support</h1>
          <p className="support-subtitle">We're here to help! Please fill out the form below.</p>
          <form onSubmit={handleSubmit} className="support-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="support-button">
              Submit Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;