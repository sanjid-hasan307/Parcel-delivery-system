import React from 'react';
import StarRating from '@/components/StarRating';
import defaultProfilePic from '../assets/default.jpg';
import '@/styles/UserDetailCard.css';

const UserDetailCard = ({ user }) => {
  const averageRating = user.averageRating ? parseFloat(user.averageRating).toFixed(1) : 'N/A';

  return (
    <div className="user-detail-card">
      <img src={user.profilePicture && user.profilePicture !== '' ? `http://localhost:8080${user.profilePicture}` : defaultProfilePic} alt={`${user.firstName} ${user.lastName}`} className="user-detail-pic" />
      <div className="user-detail-info">
        <h3>{user.firstName} {user.lastName}</h3>
        <p className="user-detail-role">{user.role}</p>
        <p>Email: {user.email}</p>
        <p>Phone: {user.phoneNumber}</p>
        <div className="user-detail-rating">
          <span>Average Rating: {averageRating}</span>
          {user.averageRating && <StarRating rating={user.averageRating} onRatingChange={() => {}} />}
        </div>
      </div>
    </div>
  );
};

export default UserDetailCard;
