import React from 'react';
import StarRating from './StarRating';
import defaultProfilePic from '../assets/default.jpg';
import '@/styles/ReviewCard.css';

const ReviewCard = ({ review, type }) => {
  const isMyReview = type === 'myReview';
  const isReviewAboutMe = type === 'otherReview' || type === 'reviewAboutMe';
  const isOtherTravelerReview = type === 'otherTravelerReview';

  const displayUser = isMyReview ? review.reviewedUser : review.reviewer;
  const reviewTargetUser = isMyReview ? review.reviewer : review.reviewedUser;

  return (
    <div className="review-card">
      <div className="review-header">
        <img
          src={displayUser.profilePicture && displayUser.profilePicture !== '' ? `http://localhost:8080${displayUser.profilePicture}` : defaultProfilePic}
          alt={displayUser.firstName}
          className="review-profile-pic"
        />
        <div className="review-info">
          <div className="user-details"> 
            {isMyReview ? (
              <h3>Review for {displayUser.firstName} {displayUser.lastName} <span className="user-role">- {displayUser.role}</span></h3>
            ) : (
              <h3>Review by {displayUser.firstName} {displayUser.lastName} <span className="user-role">- {displayUser.role}</span></h3>
            )}
            <p className="user-email">{displayUser.email}</p> 
          </div>
          {isOtherTravelerReview && reviewTargetUser && (
            <div className="review-target-info"> 
              <p>About: {reviewTargetUser.firstName} {reviewTargetUser.lastName} <span className="user-role">- {reviewTargetUser.role}</span></p>
              <p className="user-email">{reviewTargetUser.email}</p>
            </div>
          )}
        </div>
      </div>
      <div className="review-body">
        <div className="rating-and-date">
          <StarRating rating={review.rating} onRatingChange={() => {}} />
          <p className="review-date">{new Date(review.createdAt).toLocaleDateString()}</p>
        </div>
        <p className="review-comment">"{review.comment || 'No comment provided.'}"</p>
      </div>
    </div>
  );
};

export default ReviewCard;
