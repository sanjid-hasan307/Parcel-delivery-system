import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { notifyError } from '@/utils/toast';
import ReviewCard from '@/components/ReviewCard';
import '@/styles/ViewReviews.css';

const TravelerViewReviewsPage = () => {
  const [activeTab, setActiveTab] = useState('reviewsISubmitted');
  const [reviewsISubmitted, setReviewsISubmitted] = useState([]);
  const [reviewsAboutMe, setReviewsAboutMe] = useState([]);
  const [otherTravelerReviewsForSenders, setOtherTravelerReviewsForSenders] = useState([]);

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const token = userInfo?.token;
  const currentUserId = userInfo?._id;

  useEffect(() => {
    if (activeTab === 'reviewsISubmitted') {
      fetchReviewsISubmitted();
    } else if (activeTab === 'reviewsAboutMe') {
      fetchReviewsAboutMe();
    } else if (activeTab === 'otherTravelerReviewsForSenders') {
      fetchOtherTravelerReviewsForSenders();
    }
  }, [activeTab, token, currentUserId]);

  const fetchReviewsISubmitted = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axios.get('/api/reviews/my-reviews-by-traveler', config);
      setReviewsISubmitted(data);
    } catch (error) {
      notifyError(error.response && error.response.data.message
        ? error.response.data.message
        : error.message);
    }
  };

  const fetchReviewsAboutMe = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axios.get(`/api/reviews/for-traveler/${currentUserId}`, config);
      setReviewsAboutMe(data);
    } catch (error) {
      notifyError(error.response && error.response.data.message
        ? error.response.data.message
        : error.message);
    }
  };

  const fetchOtherTravelerReviewsForSenders = async () => {
    if (!token) {
      notifyError("User not authenticated.");
      return;
    }
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axios.get('/api/reviews/traveler-reviews-for-senders', config);
      setOtherTravelerReviewsForSenders(data);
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
          <h1 className="common-title">View Sender Reviews</h1>
          <p className="common-subtitle">See reviews you've submitted and reviews about you.</p>
        </div>

        <div className="view-reviews-page">

      <div className="tabs">
        <button
          className={activeTab === 'reviewsISubmitted' ? 'tab-active' : ''}
          onClick={() => setActiveTab('reviewsISubmitted')}
        >
          My Reviews
        </button>
        <button
          className={activeTab === 'reviewsAboutMe' ? 'tab-active' : ''}
          onClick={() => setActiveTab('reviewsAboutMe')}
        >
          Reviews About Me
        </button>
        <button
          className={activeTab === 'otherTravelerReviewsForSenders' ? 'tab-active' : ''}
          onClick={() => setActiveTab('otherTravelerReviewsForSenders')}
        >
          Other Reviews
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'reviewsISubmitted' && (
          <div className="my-reviews-section">
            {reviewsISubmitted.length === 0 ? (
              <p>You haven't submitted any reviews yet.</p>
            ) : (
              reviewsISubmitted.map((review) => (
                <ReviewCard key={review._id} review={review} type="myReview" />
              ))
            )}
          </div>
        )}

        {activeTab === 'reviewsAboutMe' && (
          <div className="other-reviews-section">
            {reviewsAboutMe.length === 0 ? (
              <p>No reviews about you yet.</p>
            ) : (
              reviewsAboutMe.map((review) => (
                <ReviewCard key={review._id} review={review} type="otherReview" />
              ))
            )}
          </div>
        )}

        {activeTab === 'otherTravelerReviewsForSenders' && (
          <div className="other-traveler-reviews-for-senders-section">
            {otherTravelerReviewsForSenders.length === 0 ? (
              <p>No reviews from other travelers for senders found yet.</p>
            ) : (
              otherTravelerReviewsForSenders.map((review) => (
                <ReviewCard key={review._id} review={review} type="otherTravelerReview" />
              ))
            )}
          </div>
        )}
      </div>
    </div>
      </div>
    </div>
  );
};

export default TravelerViewReviewsPage;