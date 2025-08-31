import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { notifyError, notifySuccess } from '@/utils/toast';
import ParcelRequestCard from '@/components/ParcelRequestCard';
import '@/styles/Dashboard.css';
import '@/styles/CommonTitleBox.css';

const TravelerMyDeliveriesPage = () => {
  const [parcelRequests, setParcelRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMyAcceptedParcelRequests = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await axios.get('/api/parcel-requests/my-accepted', config);
        setParcelRequests(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch your accepted parcel requests.');
        notifyError(err.response?.data?.message || 'Failed to fetch your accepted parcel requests.');
        setLoading(false);
      }
    };

    fetchMyAcceptedParcelRequests();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      const { data } = await axios.put(`/api/parcel-requests/${id}/status`, { status: newStatus }, config);
      notifySuccess(`Parcel status updated to ${newStatus}!`);
      
      setParcelRequests(parcelRequests.map((request) => (request._id === id ? data : request)));
    } catch (err) {
      notifyError(err.response?.data?.message || 'Failed to update parcel status.');
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="max-w-7xl mx-auto">
          <div className="title-container">
            <h1 className="common-title">My Accepted Deliveries</h1>
            <p className="common-subtitle">Track the status of parcels you are currently delivering.</p>
          </div>
          <h1 className="dashboard-header">Loading your accepted parcel requests...</h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="max-w-7xl mx-auto">
          <div className="title-container">
            <h1 className="common-title">My Accepted Deliveries</h1>
            <p className="common-subtitle">Track the status of parcels you are currently delivering.</p>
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
          <h1 className="common-title">My Accepted Deliveries</h1>
          <p className="common-subtitle">Track the status of parcels you are currently delivering.</p>
        </div>
        {parcelRequests.length === 0 ? (
          <p className="text-center text-gray-600">You haven't accepted any parcel requests yet.</p>
        ) : (
          <div className="dashboard-grid">
            {parcelRequests.map((request) => (
              <ParcelRequestCard key={request._id} request={request} onUpdateStatus={handleUpdateStatus} showActions={true} isTravelerView={true} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TravelerMyDeliveriesPage;