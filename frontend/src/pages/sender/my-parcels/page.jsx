import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { notifyError } from '@/utils/toast';
import ParcelRequestCard from '@/components/ParcelRequestCard';
import '@/styles/Dashboard.css';
import '@/styles/CommonTitleBox.css';

const SenderParcelRequestsPage = () => {
  const [parcelRequests, setParcelRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMySentParcelRequests = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await axios.get('/api/parcel-requests/my-sent', config);
        setParcelRequests(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch parcel requests.');
        notifyError(err.response?.data?.message || 'Failed to fetch parcel requests.');
        setLoading(false);
      }
    };

    fetchMySentParcelRequests();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="max-w-7xl mx-auto">
          <div className="title-container">
            <h1 className="common-title">My Sent Parcel Requests</h1>
            <p className="common-subtitle">Track the status of your created parcel requests.</p>
          </div>
          <h1 className="dashboard-header">Loading your parcel requests...</h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="max-w-7xl mx-auto">
          <div className="title-container">
            <h1 className="common-title">My Sent Parcel Requests</h1>
            <p className="common-subtitle">Track the status of your created parcel requests.</p>
          </div>
          <h1 className="dashboard-header">Error: {error}</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">My Sent Parcel Requests</h1>
          <p className="common-subtitle">Track the status of your created parcel requests.</p>
        </div>
        {parcelRequests.length === 0 ? (
          <p className="text-center text-gray-600">You haven't created any parcel requests yet.</p>
        ) : (
          <div className="dashboard-grid">
            {parcelRequests.map((request) => (
              <ParcelRequestCard key={request._id} request={request} isSenderView={true} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SenderParcelRequestsPage;