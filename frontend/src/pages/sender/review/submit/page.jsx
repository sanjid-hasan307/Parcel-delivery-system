import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { notifySuccess, notifyError } from '@/utils/toast';
import StarRating from '@/components/StarRating';
import TravelerCard from '@/components/TravelerCard';
import '@/styles/SubmitReview.css';

const SubmitReviewPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [travelers, setTravelers] = useState([]);
  const [selectedTraveler, setSelectedTraveler] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const token = userInfo?.token;

  useEffect(() => {
    if (searchQuery.length > 2) {
      const delayDebounceFn = setTimeout(() => {
        searchTravelers();
      }, 500);
      return () => clearTimeout(delayDebounceFn);
    }
  }, [searchQuery]);

  const searchTravelers = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axios.get(`/api/reviews/search-travelers?query=${searchQuery}`, config);
      setTravelers(data);
    } catch (error) {
      notifyError(error.response && error.response.data.message
        ? error.response.data.message
        : error.message);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (!selectedTraveler) {
      notifyError('Please select a traveler to review.');
      return;
    }
    if (rating === 0) {
      notifyError('Please provide a rating.');
      return;
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      };
      await axios.post('/api/reviews', { reviewedUserId: selectedTraveler._id, rating, comment }, config);
      notifySuccess('Review submitted successfully!');
      setSelectedTraveler(null);
      setRating(0);
      setComment('');
      setSearchQuery('');
      setTravelers([]);
      navigate('/sender/review/view');
    } catch (error) {
      setMessage(error.response && error.response.data.message
        ? error.response.data.message
        : error.message);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">Submit Review</h1>
          <p className="common-subtitle">Rate and review travelers you've interacted with.</p>
        </div>

        <div className="submit-review-page">
      {message && <div className="message">{message}</div>}

      <div className="search-section">
        <div className="search-input-container">
          <i className="fas fa-search search-icon"></i>
          <input
            type="text"
            placeholder="Search traveler by name, email, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        {travelers.length > 0 && searchQuery.length > 2 && (
          <div className="traveler-results">
            {travelers.map((traveler) => (
              <TravelerCard
                key={traveler._id}
                traveler={traveler}
                onSelect={() => {
                  setSelectedTraveler(traveler);
                  setSearchQuery('');
                  setTravelers([]);
                }}
              />
            ))}
          </div>
        )}
      </div>

      {selectedTraveler && (
        <div className="review-form-section">
          <h2>Reviewing: {selectedTraveler.firstName} {selectedTraveler.lastName}</h2>
          <p>Email: {selectedTraveler.email}</p>
          <p>Phone: {selectedTraveler.phoneNumber}</p>
          <img src={selectedTraveler.profilePicture ? `http://localhost:8080${selectedTraveler.profilePicture}` : '/uploads/default.png'} alt="Profile" className="traveler-profile-pic" />

          <form onSubmit={handleSubmitReview}>
            <div className="form-group rating-form-group">
              <label>Rating:</label>
              <StarRating rating={rating} onRatingChange={setRating} />
            </div>
            <div className="form-group">
              <label htmlFor="comment">Comment:</label>
              <textarea
                id="comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your review here..."
                rows="5"
              ></textarea>
            </div>
            <button type="submit" className="submit-button">Submit Review</button>
          </form>
        </div>
      )}
    </div>
    </div>
    </div>
  );
};

export default SubmitReviewPage;
