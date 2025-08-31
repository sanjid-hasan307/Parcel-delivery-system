import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { notifySuccess, notifyError } from '../utils/toast';
import defaultProfilePic from '../assets/default.jpg'; 
import '@/styles/EditProfileModal.css';

const EditProfileModal = ({ isOpen, onClose, userData, onUpdateSuccess }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    gender: '',
    dateOfBirth: '',
    phoneNumber: '',
    email: '',
    nid: '',
    password: '',
    profilePicture: '',
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    if (userData) {
      setFormData({
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        gender: userData.gender || '',
        dateOfBirth: userData.dateOfBirth ? new Date(userData.dateOfBirth).toISOString().split('T')[0] : '',
        phoneNumber: userData.phoneNumber || '',
        email: userData.email || '',
        nid: userData.nid || '',
        password: '', 
        profilePicture: userData.profilePicture || '',
      });
      setImagePreview(userData.profilePicture ? `http://localhost:8080${userData.profilePicture}` : null);
    }
  }, [userData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    for (const key in formData) {
      if (formData[key] !== '' && key !== 'profilePicture') {
        data.append(key, formData[key]);
      }
    }
    if (selectedFile) {
      data.append('profilePicture', selectedFile);
    }

    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = {
        headers: {
          'Content-Type': selectedFile ? 'multipart/form-data' : 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const res = await axios.put('/api/users/profile', data, config);
      notifySuccess('Profile updated successfully!');
      onUpdateSuccess(res.data); 
      onClose();
    } catch (error) {
      notifyError(error.response?.data?.message || 'Failed to update profile.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose}>&times;</button>
        <h2 className="text-2xl font-bold mb-4 text-center">Edit Profile</h2>
        
        <div className="profile-picture-upload-section">
          <img 
            src={imagePreview || (formData.profilePicture && formData.profilePicture !== '' ? `http://localhost:8080${formData.profilePicture}` : defaultProfilePic)}
            alt="Profile Preview" 
            className="profile-preview-image"
          />
          <input 
            type="file" 
            id="profilePicture" 
            name="profilePicture" 
            accept="image/*" 
            onChange={handleFileChange} 
            className="file-input"
          />
          <label htmlFor="profilePicture" className="file-input-label">Change Photo</label>
        </div>

        <form onSubmit={handleSubmit} className="space-y-2">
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
          <div className="modal-form-row">
            <div className="modal-form-group">
              <label htmlFor="gender">Gender</label>
              <select id="gender" name="gender" value={formData.gender} onChange={handleChange}>
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="modal-form-group">
              <label htmlFor="dateOfBirth">Date of Birth</label>
              <input type="date" id="dateOfBirth" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} />
            </div>
          </div>
          <div className="modal-form-row">
            <div className="modal-form-group">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input type="text" id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} />
            </div>
            <div className="modal-form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} />
            </div>
          </div>
          <div className="modal-form-row">
            <div className="modal-form-group">
              <label htmlFor="nid">NID</label>
              <input type="text" id="nid" name="nid" value={formData.nid} onChange={handleChange} />
            </div>
            <div className="modal-form-group">
              <label htmlFor="password">New Password</label>
              <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} placeholder="Leave blank to keep current" />
            </div>
          </div>
          <button type="submit" className="modal-submit-button">Update Profile</button>
        </form>
      </div>
    </div>
  );
};

export default EditProfileModal;
