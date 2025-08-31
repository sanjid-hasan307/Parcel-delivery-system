import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { notifyError } from '@/utils/toast';
import UserDetailCard from '@/components/UserDetailCard';
import '@/styles/UserDetails.css';
import '@/styles/CommonTitleBox.css';

const UserDetailsPage = () => {
  const [activeTab, setActiveTab] = useState('senders');
  const [senders, setSenders] = useState([]);
  const [travelers, setTravelers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const token = userInfo?.token;

  useEffect(() => {
    if (activeTab === 'senders') {
      fetchSenders();
    } else {
      fetchTravelers();
    }
  }, [activeTab]);

  const fetchSenders = async () => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axios.get('/api/users/senders', config);
      setSenders(data);
    } catch (err) {
      setError(err.response && err.response.data.message
        ? err.response.data.message
        : err.message);
      notifyError('Failed to fetch senders.');
    } finally {
      setLoading(false);
    }
  };

  const fetchTravelers = async () => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axios.get('/api/users/travelers', config);
      setTravelers(data);
    } catch (err) {
      setError(err.response && err.response.data.message
        ? err.response.data.message
        : err.message);
      notifyError('Failed to fetch travelers.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">User Details</h1>
          <p className="common-subtitle">Browse details of all senders and travelers.</p>
        </div>

        <div className="user-details-page">
          <div className="tabs">
            <button
              className={activeTab === 'senders' ? 'tab-active' : ''}
              onClick={() => setActiveTab('senders')}
            >
              Senders
            </button>
            <button
              className={activeTab === 'travelers' ? 'tab-active' : ''}
              onClick={() => setActiveTab('travelers')}
            >
              Travelers
            </button>
          </div>

          <div className="tab-content">
            {loading ? (
              <p>Loading users...</p>
            ) : error ? (
              <p className="error-message">Error: {error}</p>
            ) : (
              <div className="user-cards-grid">
                {activeTab === 'senders' && senders.length === 0 && <p>No senders found.</p>}
                {activeTab === 'travelers' && travelers.length === 0 && <p>No travelers found.</p>}

                {activeTab === 'senders' && senders.map(user => (
                  <UserDetailCard key={user._id} user={user} />
                ))}

                {activeTab === 'travelers' && travelers.map(user => (
                  <UserDetailCard key={user._id} user={user} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailsPage;
