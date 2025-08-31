import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios'; 
import UserCard from '@/components/UserCard.jsx';
import Dashbox from '@/components/Dashbox.jsx'; 
import EditProfileModal from '@/components/EditProfileModal.jsx';
import '@/styles/CommonCard.css';
import '@/styles/TravelerDashboard.css'; 
import '@/styles/CommonTitleBox.css'; 

const TravelerDashboardPage = () => {
  const [user, setUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deliveredCount, setDeliveredCount] = useState(0); 

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
  }, []);

  useEffect(() => {
    const fetchDeliveredCount = async () => {
      if (user && user.token) {
        try {
          const config = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          };
          const { data } = await axios.get('/api/parcel-requests/my-accepted', config);
          const delivered = data.filter(parcel => parcel.status === 'delivered');
          setDeliveredCount(delivered.length);
        } catch (error) {
          setDeliveredCount(0); 
        }
      }
    };

    fetchDeliveredCount();
  }, [user]); 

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
    return <div className="flex justify-center items-center min-h-screen text-xl">Loading user data...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">Traveler Dashboard</h1>
          <p className="common-subtitle">Manage your trips and parcel deliveries.</p>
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
              <Link to="/traveler/carrywave-card" className="dashbox-link">View Card</Link>
            </Dashbox>

            <Dashbox>
              <div className="dashbox-icon">🔍</div>
              <h3 className="dashbox-title">Search Parcels by Route</h3>
              <p className="dashbox-description">Find parcels along your travel route.</p>
              <Link to="/traveler/search-parcels" className="dashbox-link">Search Route</Link>
            </Dashbox>


            <Dashbox>
              <div className="dashbox-icon">📦</div>
              <h3 className="dashbox-title">Available Parcels</h3>
              <p className="dashbox-description">Browse parcels available for delivery along your routes.</p>
              <Link to="/traveler/parcels" className="dashbox-link">Find Parcels</Link>
            </Dashbox>

            <Dashbox>
              <div className="dashbox-icon">🚚</div>
              <h3 className="dashbox-title">Current Deliveries</h3>
              <p className="dashbox-description">Track the status of parcels you are currently delivering.</p>
              <Link to="/traveler/deliveries" className="dashbox-link">View Deliveries</Link>
            </Dashbox>

            <Dashbox>
              <div className="dashbox-icon">⭐</div>
              <h3 className="dashbox-title">Review Senders</h3>
              <p className="dashbox-description">Rate and review senders you've worked with.</p>
              <Link to="/traveler/review/submit" className="dashbox-link">Submit Review</Link>
            </Dashbox>

            <Dashbox>
              <div className="dashbox-icon">💬</div>
              <h3 className="dashbox-title">View Sender Reviews</h3>
              <p className="dashbox-description">See reviews you've submitted and reviews about you.</p>
              <Link to="/traveler/review/view" className="dashbox-link">View Reviews</Link>
            </Dashbox>

            <Dashbox>
              <div className="dashbox-icon">👤</div>
              <h3 className="dashbox-title">User Details</h3>
              <p className="dashbox-description">View details of all senders and travelers.</p>
              <Link to="/user-details" className="dashbox-link">View Details</Link>
            </Dashbox>
             <Dashbox>
              <div className="dashbox-icon">🎁</div>
              <h3 className="dashbox-title">Rewards</h3>
              <p className="dashbox-description">Earn points and redeem bonuses for deliveries.</p>
              <Link to="/traveler/rewards" className="dashbox-link">View Rewards</Link>
            </Dashbox>

            <Dashbox>
              <div className="earnings-card-content">
                <div className="dashbox-icon">💰</div>
                <h3 className="dashbox-title">Total Earnings</h3>
                <p className="dashbox-description">Your current balance:</p>
                <div className="earnings-display">{user.coins}</div>
               
              </div>
            </Dashbox>

            <Dashbox>
              <div className="earnings-card-content">
                <div className="dashbox-icon">✅</div>
                <h3 className="dashbox-title">Total Deliveries</h3>
                <p className="dashbox-description">Parcels delivered:</p>
                <div className="earnings-display">{deliveredCount}</div>
              </div>
            </Dashbox>

           
          </div>
        </div>
      </div>
      <EditProfileModal isOpen={isModalOpen} onClose={handleCloseModal} userData={user} onUpdateSuccess={handleUpdateSuccess} />
    </div>
  );
};

export default TravelerDashboardPage;
