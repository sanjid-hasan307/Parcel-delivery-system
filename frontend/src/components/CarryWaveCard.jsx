import React from 'react';
import '../styles/CarryWaveCard.css';
import logo from '../assets/logo.png';

const CarryWaveCard = ({ user, onTopup }) => {
  return (
    <div className="carry-wave-card-container">
      <div className="carry-wave-card">
        <div className="card-header">
          <img src={logo} alt="CarryWave Logo" className="card-logo" />
          <div className="card-title">CarryWave Card</div>
        </div>
        <div className="card-body">
          <div className="user-info">
            <div className="info-item">
              <span className="label">Name:</span>
              <span className="value">{user.firstName} {user.lastName}</span>
            </div>
            <div className="info-item">
              <span className="label">Email:</span>
              <span className="value">{user.email}</span>
            </div>
            <div className="info-item">
              <span className="label">Phone:</span>
              <span className="value">{user.phoneNumber}</span>
            </div>
            <div className="info-item">
              <span className="label">Role:</span>
              <span className="value">{user.role}</span>
            </div>
          </div>
          <div className="coin-balance">
            <div className="coin-icon">💰</div>
            <div className="balance">
              <span className="label">Coins:</span>
              <span className="value">{user.coins}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarryWaveCard;