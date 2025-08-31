import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { notifySuccess, notifyError } from '@/utils/toast';
import StarRating from '@/components/StarRating';
import SenderCard from '@/components/SenderCard';
import '@/styles/SubmitReview.css';

const TravelerSubmitReviewPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [senders, setSenders] = useState([]);
  const [selectedSender, setSelectedSender] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const token = userInfo?.token;

  useEffect(() => {
    if (searchQuery.length > 2) {
      const delayDebounceFn = setTimeout(() => {
        searchSenders();
      }, 500);
      return () => clearTimeout(delayDebounceFn);
    }
  }, [searchQuery]);

  const searchSenders = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axios.get(`/api/reviews/search-senders?query=${searchQuery}`, config);
      setSenders(data);
    } catch (error) {
      notifyError(error.response && error.response.data.message
        ? error.response.data.message
        : error.message);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (!selectedSender) {
      notifyError('Please select a sender to review.');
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
      await axios.post('/api/reviews', { reviewedUserId: selectedSender._id, rating, comment }, config);
      notifySuccess('Review submitted successfully!');
      setSelectedSender(null);
      setRating(0);
      setComment('');
      setSearchQuery('');
      setSenders([]);
      navigate('/traveler/review/view');
    } catch (error) {
      notifyError(error.response && error.response.data.message
        ? error.response.data.message
        : error.message);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">Review Senders</h1>
          <p className="common-subtitle">Rate and review senders you've worked with.</p>
        </div>

        <div className="submit-review-page">

      <div className="search-section">
        <div className="search-input-container">
          <i className="fas fa-search search-icon"></i>
          <input
            type="text"
            placeholder="Search sender by name, email, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        {senders.length > 0 && searchQuery.length > 2 && (
          <div className="traveler-results">
            {senders.map((sender) => (
              <SenderCard
                key={sender._id}
                sender={sender}
                onSelect={() => {
                  setSelectedSender(sender);
                  setSearchQuery('');
                  setSenders([]);
                }}
              />
            ))}
          </div>
        )}
      </div>

      {selectedSender && (
        <div className="review-form-section">
          <h2>Reviewing: {selectedSender.firstName} {selectedSender.lastName}</h2>
          <p>Email: {selectedSender.email}</p>
          <p>Phone: {selectedSender.phoneNumber}</p>
          <img src={selectedSender.profilePicture ? `http://localhost:8080${selectedSender.profilePicture}` : '/uploads/default.png'} alt="Profile" className="traveler-profile-pic" />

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

export default TravelerSubmitReviewPage;
