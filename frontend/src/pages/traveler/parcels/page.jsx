import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { notifyError, notifySuccess } from '@/utils/toast';
import ParcelRequestCard from '@/components/ParcelRequestCard';
import { useLocation } from 'react-router-dom'; 
import '@/styles/Dashboard.css';
import '@/styles/CommonTitleBox.css';

const TravelerAvailableParcelsPage = () => {
  const [parcelRequests, setParcelRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();

  const fetchAvailableParcelRequests = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const queryParams = new URLSearchParams(location.search);
      const originCity = queryParams.get('originCity') || '';
      const departureDate = queryParams.get('departureDate') || '';
      const addressKeyword = queryParams.get('addressKeyword') || '';

      const apiUrl = `/api/parcel-requests/available?originCity=${originCity}&departureDate=${departureDate}&addressKeyword=${addressKeyword}`;

      const { data } = await axios.get(apiUrl, config);
      setParcelRequests(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch available parcel requests.');
      notifyError(err.response?.data?.message || 'Failed to fetch available parcel requests.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAvailableParcelRequests();
  }, [location.search]);

  const handleAcceptRequest = async (id) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      await axios.put(`/api/parcel-requests/${id}/accept`, {}, config);
      notifySuccess('Parcel request accepted!');
      
      setParcelRequests(parcelRequests.filter((request) => request._id !== id));
    } catch (err) {
      notifyError(err.response?.data?.message || 'Failed to accept parcel request.');
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="max-w-7xl mx-auto">
          <div className="title-container">
            <h1 className="common-title">Available Parcel Requests</h1>
            <p className="common-subtitle">Browse parcels available for delivery along your routes.</p>
          </div>
          <h1 className="dashboard-header">Loading available parcel requests...</h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="max-w-7xl mx-auto">
          <div className="title-container">
            <h1 className="common-title">Available Parcel Requests</h1>
            <p className="common-subtitle">Browse parcels available for delivery along your routes.</p>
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
          <h1 className="common-title">Available Parcel Requests</h1>
          <p className="common-subtitle">Browse parcels available for delivery along your routes.</p>
        </div>
        
        {parcelRequests.length === 0 ? (
          <p className="text-center text-gray-600">No available parcel requests at the moment.</p>
        ) : (
          <div className="dashboard-grid">
            {parcelRequests.map((request) => (
              <ParcelRequestCard key={request._id} request={request} onAccept={handleAcceptRequest} showActions={true} isTravelerView={true} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TravelerAvailableParcelsPage;