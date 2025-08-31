import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import UserCard from '@/components/UserCard.jsx';
import Dashbox from '@/components/Dashbox.jsx';
import EditProfileModal from '@/components/EditProfileModal.jsx';
import '@/styles/CommonCard.css';
import '@/styles/SenderDashboard.css';
import '@/styles/CommonTitleBox.css';

const SenderDashboardPage = () => {
  const [user, setUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
  }, []);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleUpdateSuccess = (updatedUser) => {
    setUser(updatedUser);
  };

  if (!user) {
    return <div className="flex justify-center items-align-items: center; min-h-screen text-xl">Loading user data...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">Sender Dashboard</h1>
          <p className="common-subtitle">Manage your parcel requests and track deliveries.</p>
        </div>

        <div className="dashboard-main-content">
          <div>
            <UserCard user={user} onEditProfileClick={handleOpenModal} />
          </div>

            <div className="dashboard-dashbox-grid">
            <Dashbox>
              <div className="dashbox-icon">💳</div>
              <h3 className="dashbox-title">CarryWave Card</h3>
              <p className="dashbox-description">View your card and transaction history.</p>
              <Link to="/sender/carrywave-card" className="dashbox-link">View Card</Link>
            </Dashbox>

            <Dashbox>
              <div className="dashbox-icon">📦</div>
              <h3 className="dashbox-title">Create New Parcel</h3>
              <p className="dashbox-description">Start a new delivery request.</p>
              <Link to="/sender/create-parcel" className="dashbox-link">Create Parcel</Link>
            </Dashbox>

            <Dashbox>
              <div className="dashbox-icon">🚚</div>
              <h3 className="dashbox-title">View My Parcels</h3>
              <p className="dashbox-description">Track your ongoing and past deliveries.</p>
              <Link to="/sender/my-parcels" className="dashbox-link">View Parcels</Link>
            </Dashbox>

            <Dashbox>
              <div className="dashbox-icon">⭐</div>
              <h3 className="dashbox-title">Submit Review</h3>
              <p className="dashbox-description">Rate and review travelers.</p>
              <Link to="/sender/review/submit" className="dashbox-link">Submit Review</Link>
            </Dashbox>

            <Dashbox>
              <div className="dashbox-icon">💬</div>
              <h3 className="dashbox-title">View Reviews</h3>
              <p className="dashbox-description">See your reviews and others' reviews.</p>
              <Link to="/sender/review/view" className="dashbox-link">View Reviews</Link>
            </Dashbox>

            <Dashbox>
              <div className="dashbox-icon">👤</div>
              <h3 className="dashbox-title">User Details</h3>
              <p className="dashbox-description">View details of all senders and travelers.</p>
              <Link to="/user-details" className="dashbox-link">View Details</Link>
            </Dashbox>
          </div>
        </div>
      </div>
      <EditProfileModal isOpen={isModalOpen} onClose={handleCloseModal} userData={user} onUpdateSuccess={handleUpdateSuccess} />
    </div>
  );
};

export default SenderDashboardPage;