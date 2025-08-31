import React from 'react';
import '@/styles/TravelerCard.css';
import defaultProfilePic from '../assets/default.jpg';

const SenderCard = ({ sender, onSelect }) => {
  return (
    <div className="traveler-card" onClick={onSelect}>
      <img src={sender.profilePicture && sender.profilePicture !== '' ? `http://localhost:8080${sender.profilePicture}` : defaultProfilePic} alt={`${sender.firstName} ${sender.lastName}`} className="traveler-card-pic" />
      <div className="traveler-card-info">
        <h3>{sender.firstName} {sender.lastName}</h3>
        <p>{sender.email}</p>
        <p>{sender.phoneNumber}</p>
      </div>
    </div>
  );
};

export default SenderCard;
