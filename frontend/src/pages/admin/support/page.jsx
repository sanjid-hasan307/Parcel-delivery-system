import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { notifySuccess, notifyError } from '@/utils/toast';
import '@/styles/AdminSupportPage.css';

const AdminSupportPage = () => {
  const [supportRequests, setSupportRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [solutionText, setSolutionText] = useState('');

  const fetchSupportRequests = async () => {
    setLoading(true);
    try {
      const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
      const config = {
        headers: {
          Authorization: `Bearer ${adminInfo.token}`,
        },
      };
      const { data } = await axios.get('/api/support/admin', config);
      setSupportRequests(data);
      setLoading(false);
    } catch (err) {
      setError(err.response.data.message || 'Failed to fetch support requests');
      notifyError(err.response.data.message || 'Failed to fetch support requests');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSupportRequests();
  }, []);

  const handleProvideSolution = (request) => {
    setSelectedRequest(request);
    setSolutionText(request.solution || '');
    setIsModalOpen(true);
  };

  const handleSolutionSubmit = async (e) => {
    e.preventDefault();
    if (!solutionText) {
      notifyError('Solution cannot be empty');
      return;
    }

    try {
      const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminInfo.token}`,
        },
      };

      await axios.put(`/api/support/admin/${selectedRequest._id}`, { solution: solutionText }, config);
      notifySuccess('Solution submitted and email sent!');
      fetchSupportRequests();
      setIsModalOpen(false);
      setSolutionText('');
    } catch (error) {
      notifyError(error.response.data.message || 'Failed to submit solution');
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen text-xl">Loading support requests...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center min-h-screen text-xl text-red-500">Error: {error}</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="title-container">
        <h1 className="common-title">Manage Support Requests</h1>
        <p className="common-subtitle">View and resolve user support inquiries.</p>
      </div>
      <div className="admin-support-tickets-list">
          {supportRequests.map((request) => (
            <div key={request._id} className="support-request-card">
              <div className="card-header">
                <h3 className="card-title">{request.name}</h3>
                <span className={`status-badge status-${request.status}`}>
                  {request.status}
                </span>
              </div>
              <div className="card-body">
                <p><strong>Email:</strong> {request.email}</p>
                <p><strong>Phone:</strong> {request.phoneNumber}</p>
                <p><strong>Message:</strong> {request.message}</p>
                <p><strong>Requested At:</strong> {new Date(request.createdAt).toLocaleString()}</p>
                <p><strong>Solution:</strong> {request.solution || 'N/A'}</p>
              </div>
              <div className="card-actions">
                {request.status === 'pending' ? (
                  <button
                    onClick={() => handleProvideSolution(request)}
                    className="support-action-button edit"
                  >
                    Provide Solution
                  </button>
                ) : (
                  <button
                    onClick={() => handleProvideSolution(request)}
                    className="support-action-button edit"
                    disabled
                  >
                    View Solution
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

      
      {isModalOpen && selectedRequest && (
        <div className="modal-overlay open" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-button" onClick={() => setIsModalOpen(false)}>&times;</button>
            <h2 className="text-2xl font-bold mb-4 text-center">Provide Solution for {selectedRequest.name}</h2>
            <p className="mb-4">Original Message: {selectedRequest.message}</p>
            <form onSubmit={handleSolutionSubmit} className="space-y-4">
              <div className="modal-form-group">
                <label htmlFor="solution">Solution</label>
                <textarea
                  id="solution"
                  name="solution"
                  rows="5"
                  value={solutionText}
                  onChange={(e) => setSolutionText(e.target.value)}
                  required
                ></textarea>
              </div>
              <button type="submit" className="modal-submit-button">Submit Solution</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSupportPage;