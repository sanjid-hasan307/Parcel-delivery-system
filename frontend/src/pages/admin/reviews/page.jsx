import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { notifySuccess, notifyError } from '@/utils/toast';
import '@/styles/AdminReviews.css';
import '@/styles/CommonTitleBox.css';

const AdminReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterRole, setFilterRole] = useState('all');

  const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
  const token = adminInfo?.token;

  useEffect(() => {
    fetchReviews();
  }, [filterRole]);

  const fetchReviews = async () => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axios.get('/api/admin/reviews', config);
      
      let filteredData = data;
      if (filterRole !== 'all') {
        filteredData = data.filter(review => {
          if (filterRole === 'sender') {
            return review.reviewedUser.role === 'sender';
          } else if (filterRole === 'traveler') {
            return review.reviewedUser.role === 'traveler';
          }
          return true;
        });
      }
      setReviews(filteredData);
    } catch (err) {
      setError(err.response && err.response.data.message
        ? err.response.data.message
        : err.message);
      notifyError('Failed to fetch reviews.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        await axios.delete(`/api/admin/reviews/${id}`, config);
        notifySuccess('Review deleted successfully!');
        fetchReviews();
      } catch (err) {
        notifyError(err.response && err.response.data.message
          ? err.response.data.message
          : err.message);
      }
    }
  };

  return (
    <div className="dashboard-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">Manage Reviews</h1>
          <p className="common-subtitle">View, filter, and delete user reviews.</p>
        </div>

        <div className="admin-reviews-page">
          <div className="filter-controls">
            <label htmlFor="roleFilter">Filter by Reviewed User Role:</label>
            <select
              id="roleFilter"
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
            >
              <option value="all">All</option>
              <option value="sender">Sender</option>
              <option value="traveler">Traveler</option>
            </select>
          </div>

          {loading ? (
            <p>Loading reviews...</p>
          ) : error ? (
            <p className="error-message">Error: {error}</p>
          ) : reviews.length === 0 ? (
            <p>No reviews found.</p>
          ) : (
            <div className="reviews-table-container">
              <table className="reviews-table">
                <thead>
                  <tr>
                    <th>Reviewer</th>
                    <th>Reviewed User</th>
                    <th>Rating</th>
                    <th>Comment</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reviews.map((review) => (
                    <tr key={review._id}>
                      <td>{review.reviewer.firstName} {review.reviewer.lastName} ({review.reviewer.role})</td>
                      <td>{review.reviewedUser.firstName} {review.reviewedUser.lastName} ({review.reviewedUser.role})</td>
                      <td>{review.rating}</td>
                      <td>{review.comment || 'N/A'}</td>
                      <td>{new Date(review.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button
                          className="delete-button"
                          onClick={() => handleDeleteReview(review._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminReviewsPage;
