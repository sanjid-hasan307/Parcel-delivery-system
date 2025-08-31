import React from 'react';
import '@/styles/TravelerCard.css';
import defaultProfilePic from '../assets/default.jpg';

const TravelerCard = ({ traveler, onSelect }) => {
  return (
    <div className="traveler-card" onClick={onSelect}>
      <img src={traveler.profilePicture && traveler.profilePicture !== '' ? `http://localhost:8080${traveler.profilePicture}` : defaultProfilePic} alt={`${traveler.firstName} ${traveler.lastName}`} className="traveler-card-pic" />
      <div className="traveler-card-info">
        <h3>{traveler.firstName} {traveler.lastName}</h3>
        <p>{traveler.email}</p>
        <p>{traveler.phoneNumber}</p>
      </div>
    </div>
  );
};

export default TravelerCard;
