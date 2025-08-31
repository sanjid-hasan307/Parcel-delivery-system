import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { notifySuccess, notifyError } from '../utils/toast';
import '@/styles/EditProfileModal.css'; 

const EditUserModal = ({ isOpen, onClose, userData, onUpdateSuccess }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: '',
    isVerified: false,
    password: '',
    confirmPassword: '',
  });

  useEffect(() => {
    if (userData) {
      setFormData({
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        email: userData.email || '',
        role: userData.role || '',
        isVerified: userData.isVerified || false,
        password: '',
        confirmPassword: '',
      });
    }
  }, [userData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password && formData.password !== formData.confirmPassword) {
      notifyError('Passwords do not match');
      return;
    }

    try {
      const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminInfo.token}`,
        },
      };

      const dataToSend = { ...formData };
      if (!dataToSend.password) {
        delete dataToSend.password;
        delete dataToSend.confirmPassword;
      }

      const res = await axios.put(`/api/admin/users/${userData._id}`, dataToSend, config);
      notifySuccess('User updated successfully');
      onUpdateSuccess(res.data); 
      onClose();
    } catch (error) {
      notifyError(error.response.data.message || 'Failed to update user');
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose}>&times;</button>
        <h2 className="text-2xl font-bold mb-4 text-center">Edit User</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="modal-form-row">
            <div className="modal-form-group">
              <label htmlFor="firstName">First Name</label>
              <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} />
            </div>
            <div className="modal-form-group">
              <label htmlFor="lastName">Last Name</label>
              <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} />
            </div>
          </div>
          <div className="modal-form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} />
          </div>
          <div className="modal-form-group">
            <label htmlFor="role">Role</label>
            <select id="role" name="role" value={formData.role} onChange={handleChange}>
              <option value="sender">Sender</option>
              <option value="traveler">Traveler</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="modal-form-group">
            <label htmlFor="isVerified">Verified</label>
            <input type="checkbox" id="isVerified" name="isVerified" checked={formData.isVerified} onChange={handleChange} />
          </div>
          <div className="modal-form-row">
            <div className="modal-form-group">
              <label htmlFor="password">New Password</label>
              <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} />
            </div>
            <div className="modal-form-group">
              <label htmlFor="confirmPassword">Confirm New Password</label>
              <input type="password" id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
            </div>
          </div>
          <button type="submit" className="modal-submit-button">Update User</button>
        </form>
      </div>
    </div>
  );
};

export default EditUserModal;