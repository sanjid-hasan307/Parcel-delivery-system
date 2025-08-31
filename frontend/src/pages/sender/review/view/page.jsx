import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { notifyError } from '@/utils/toast';
import ReviewCard from '@/components/ReviewCard';
import '@/styles/ViewReviews.css';

const ViewReviewsPage = () => {
  const [activeTab, setActiveTab] = useState('myReviews');
  const [myReviews, setMyReviews] = useState([]);
  const [otherReviews, setOtherReviews] = useState([]);
  const [reviewsAboutMe, setReviewsAboutMe] = useState([]);

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const token = userInfo?.token;
  const currentUserId = userInfo?._id;

  useEffect(() => {
    if (activeTab === 'myReviews') {
      fetchMyReviews();
    } else if (activeTab === 'otherReviews') {
      setOtherReviews([]);
    } else if (activeTab === 'reviewsAboutMe') {
      fetchReviewsAboutMe();
    }
  }, [activeTab, token, currentUserId]);

  const fetchMyReviews = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axios.get('/api/reviews/my-reviews-by-sender', config);
      setMyReviews(data);
    } catch (error) {
      notifyError(error.response && error.response.data.message
        ? error.response.data.message
        : error.message);
    }
  };

  const fetchReviewsAboutMe = async () => {
    if (!token || !currentUserId) {
      notifyError("User not authenticated.");
      return;
    }
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axios.get(`/api/reviews/for-sender/${currentUserId}`, config);
      setReviewsAboutMe(data);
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
          <h1 className="common-title">View Reviews</h1>
          <p className="common-subtitle">See reviews you've submitted and reviews about travelers.</p>
        </div>

        <div className="view-reviews-page">

      <div className="tabs">
        <button
          className={activeTab === 'myReviews' ? 'tab-active' : ''}
          onClick={() => setActiveTab('myReviews')}
        >
          My Reviews
        </button>
        <button
          className={activeTab === 'otherReviews' ? 'tab-active' : ''}
          onClick={() => setActiveTab('otherReviews')}
        >
          Other Reviews
        </button>
        <button
          className={activeTab === 'reviewsAboutMe' ? 'tab-active' : ''}
          onClick={() => setActiveTab('reviewsAboutMe')}
        >
          Reviews About Me
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'myReviews' && (
          <div className="my-reviews-section">
            {myReviews.length === 0 ? (
              <p>You haven't submitted any reviews yet.</p>
            ) : (
              myReviews.map((review) => (
                <ReviewCard key={review._id} review={review} type="myReview" />
              ))
            )}
          </div>
        )}

        {activeTab === 'otherReviews' && (
          <div className="other-reviews-section">
            <p>This section will display reviews about travelers from other senders.</p>
            <p>To implement this, a search or selection mechanism for travelers would be needed.</p>
            {otherReviews.length === 0 ? (
              <p>No other reviews to display for selected traveler.</p>
            ) : (
              otherReviews.map((review) => (
                <ReviewCard key={review._id} review={review} type="otherReview" />
              ))
            )}
          </div>
        )}

        {activeTab === 'reviewsAboutMe' && (
          <div className="reviews-about-me-section">
            {reviewsAboutMe.length === 0 ? (
              <p>No reviews about you yet.</p>
            ) : (
              reviewsAboutMe.map((review) => (
                <ReviewCard key={review._id} review={review} type="reviewAboutMe" />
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

export default ViewReviewsPage;