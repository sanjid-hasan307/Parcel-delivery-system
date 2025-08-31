import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { notifyError, notifySuccess } from '@/utils/toast';
import { Link } from 'react-router-dom';
import '@/styles/Dashboard.css';
import '@/styles/CommonTitleBox.css';

const AdminManageParcelsPage = () => {
  const [parcelRequests, setParcelRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllParcelRequests = async () => {
      try {
        const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
        const config = {
          headers: {
            Authorization: `Bearer ${adminInfo.token}`,
          },
        };
        const { data } = await axios.get('/api/parcel-requests/all', config);
        setParcelRequests(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch all parcel requests.');
        notifyError(err.response?.data?.message || 'Failed to fetch all parcel requests.');
        setLoading(false);
      }
    };

    fetchAllParcelRequests();
  }, []);

  const handleDeleteRequest = async (id) => {
    if (window.confirm('Are you sure you want to delete this parcel request?')) {
      try {
        const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
        const config = {
          headers: {
            Authorization: `Bearer ${adminInfo.token}`,
          },
        };
        await axios.delete(`/api/parcel-requests/${id}`, config);
        notifySuccess('Parcel request deleted successfully!');
        setParcelRequests(parcelRequests.filter((request) => request._id !== id));
      } catch (err) {
        notifyError(err.response?.data?.message || 'Failed to delete parcel request.');
      }
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
      const config = {
        headers: {
          Authorization: `Bearer ${adminInfo.token}`,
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
    return <div className="dashboard-container"><h1 className="dashboard-header">Loading all parcel requests...</h1></div>;
  }

  if (error) {
    return <div className="dashboard-container"><h1 className="dashboard-header">Error: {error}</h1></div>;
  }

  return (
    <div className="dashboard-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">Manage All Parcel Requests</h1>
          <p className="common-subtitle">View, edit, and delete all parcel requests in the system.</p>
        </div>
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Sender</th>
                <th>Traveler</th>
                <th>From</th>
                <th>To</th>
                <th>Item Type</th>
                <th>Weight</th>
                <th>Price</th>
                <th>Pickup Date</th>
                <th>Delivery Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {parcelRequests.map((request) => (
                <tr key={request._id}>
                  <td>{request.sender ? `${request.sender.firstName} ${request.sender.lastName}` : 'N/A'}</td>
                  <td>{request.traveler ? `${request.traveler.firstName} ${request.traveler.lastName}` : 'N/A'}</td>
                  <td>{request.pickupLocation.city}</td>
                  <td>{request.destinationLocation.city}</td>
                  <td>{request.parcelDetails.itemType}</td>
                  <td>{request.parcelDetails.weight} {request.parcelDetails.weightUnit}</td>
                  <td>৳{request.offerPrice}</td>
                  <td>{new Date(request.deliveryTimeframe.pickupStartDate).toLocaleDateString()}</td>
                  <td>{new Date(request.deliveryTimeframe.deliveryStartDate).toLocaleDateString()}</td>
                  <td>{request.status}</td>
                  <td>
                    <Link to={`/admin/parcels/edit/${request._id}`} className="table-button edit-button">Edit</Link>
                    <button onClick={() => handleDeleteRequest(request._id)} className="table-button delete-button">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminManageParcelsPage;
