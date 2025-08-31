import React from 'react';
import '@/styles/StarRating.css';

const StarRating = ({ rating, onRatingChange }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="star-rating">
      {stars.map((star) => (
        <svg
          key={star}
          className={star <= rating ? 'star-filled' : 'star-empty'}
          onClick={() => onRatingChange(star)}
          viewBox="0 0 24 24"
          fill="currentColor"
          width="24px"
          height="24px"
        >
          <path d="M12 .587l3.668 7.568 8.332 1.207-6.001 5.853 1.416 8.292L12 18.896l-7.415 3.898 1.416-8.292-6.001-5.853 8.332-1.207L12 .587z"/>
        </svg>
      ))}
    </div>
  );
};

export default StarRating;