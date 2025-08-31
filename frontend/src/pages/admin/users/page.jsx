import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { notifySuccess, notifyError } from '@/utils/toast';
import EditUserModal from '@/components/EditUserModal';
import { Link } from 'react-router-dom';
import defaultProfilePic from '../../../assets/default.jpg';
import '../../../styles/AdminUsers.css';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
      const config = {
        headers: {
          Authorization: `Bearer ${adminInfo.token}`,
        },
      };
      const { data } = await axios.get('/api/admin/users', config);
      setUsers(data);
      setLoading(false);
    } catch (err) {
      setError(err.response.data.message || 'Failed to fetch users');
      notifyError(err.response.data.message || 'Failed to fetch users');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
        const config = {
          headers: {
            Authorization: `Bearer ${adminInfo.token}`,
          },
        };
        await axios.delete(`/api/admin/users/${id}`, config);
        notifySuccess('User deleted successfully');
        fetchUsers();
      } catch (err) {
        notifyError(err.response.data.message || 'Failed to delete user');
      }
    }
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleUpdateSuccess = () => {
    fetchUsers();
    setIsModalOpen(false);
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen text-xl">Loading users...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center min-h-screen text-xl text-red-500">Error: {error}</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="title-container">
        <h1 className="common-title">Manage Users</h1>
        <p className="common-subtitle">A list of all the users in your account.</p>
      </div>
      <div className="max-w-7xl mx-auto admin-users-card">

        <div className="admin-users-table-container">
          <table className="admin-users-table">
            <thead>
              <tr>
                <th>S.No.</th>
                <th>Photo</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Verified</th>
                <th>Total Coins</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user._id}>
                  <td>{index + 1}</td>
                  <td>
                    {user.profilePicture && user.profilePicture !== '' ? (
                      <img src={`http://localhost:8080${user.profilePicture}`} alt="Profile" className="profile-photo" />
                    ) : (
                      <img src={defaultProfilePic} alt="Default Profile" className="profile-photo" />
                    )}
                  </td>
                  <td>{user.firstName ? `${user.firstName} ${user.lastName || ''}` : user.email}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.isVerified ? 'Yes' : 'No'}</td>
                  <td>{user.coins !== undefined ? `৳${user.coins}` : 'N/A'}</td>
                  <td>
                    <button
                      onClick={() => handleEdit(user)}
                      className="table-button edit-button"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="table-button delete-button"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {isModalOpen && (
        <EditUserModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          userData={selectedUser}
          onUpdateSuccess={handleUpdateSuccess}
        />
      )}
    </div>
  );
};

export default AdminUsersPage;
