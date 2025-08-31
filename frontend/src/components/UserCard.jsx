import React from 'react';
import { useNavigate } from 'react-router-dom';
import { notifySuccess } from '../utils/toast';
import '@/styles/CommonCard.css';
import adminImage from '../assets/admin.png'; 
import defaultProfilePic from '../assets/default.jpg';

const UserCard = ({ user, showEditProfile = true, onEditProfileClick = () => {} }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('userInfo'); 
    localStorage.removeItem('adminInfo'); 
    notifySuccess('Logged out successfully');
    navigate('/');
  };

  return (
    <div className="common-card">
      <div className="profile-picture-container">
        {user.role === 'admin' ? (
          <img src={adminImage} alt="Admin" className="profile-picture" />
        ) : (
          user.profilePicture && user.profilePicture !== '' ? (
            <img src={`http://localhost:8080${user.profilePicture}`} alt="Profile" className="profile-picture" />
          ) : (
            <img src={defaultProfilePic} alt="Default Profile" className="profile-picture" />
          )
        )}
      </div>
      <div className="common-card-header">
        <h2 className="common-card-title">Welcome, {user.firstName || user.username}!</h2>
        <p className="common-card-subtitle">Role: <span className="common-card-role">{user.role}</span></p>
      </div>

      <div className="common-card-body">
        <div className="common-card-item">
          <span className="common-card-label">Email:</span>
          <span className="common-card-value">{user.email || 'N/A'}</span>
        </div>
        {(user.firstName && user.lastName) && (
          <div className="common-card-item">
            <span className="common-card-label">Full Name:</span>
            <span className="common-card-value">{user.firstName} {user.lastName}</span>
          </div>
        )}
        {user.phoneNumber && (
          <div className="common-card-item">
            <span className="common-card-label">Phone:</span>
            <span className="common-card-value">{user.phoneNumber}</span>
          </div>
        )}
        {user.gender && (
          <div className="common-card-item">
            <span className="common-card-label">Gender:</span>
            <span className="common-card-value">{user.gender}</span>
          </div>
        )}
        
        {user.nid && (
          <div className="common-card-item">
            <span className="common-card-label">NID:</span>
            <span className="common-card-value">{user.nid}</span>
          </div>
        )}
      </div>

      <div className="common-card-actions">
        {showEditProfile && (
          <button
            onClick={onEditProfileClick}
            className="common-card-button edit-profile"
          >
            Edit Profile
          </button>
        )}
        <button
          onClick={handleLogout}
          className="common-card-button logout"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default UserCard;
