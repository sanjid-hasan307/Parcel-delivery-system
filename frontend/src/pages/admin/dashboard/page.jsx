import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import UserCard from '@/components/UserCard.jsx';
import Dashbox from '@/components/Dashbox.jsx';
import '@/styles/CommonCard.css';
import '@/styles/AdminDashboard.css';
import '@/styles/CommonTitleBox.css';

const AdminDashboardPage = () => {
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const adminInfo = localStorage.getItem('adminInfo');
    if (adminInfo) {
      setAdmin(JSON.parse(adminInfo));
    }
  }, []);

  if (!admin) {
    return <div className="flex justify-center items-center min-h-screen text-xl">Loading admin data...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">Admin Dashboard</h1>
          <p className="common-subtitle">Manage users, parcels, and support requests for the platform.</p>
        </div>

        <div className="dashboard-main-content">
          
          <div>
            <UserCard user={admin} showEditProfile={false} />
          </div>

          <div className="dashboard-dashbox-grid">
            <Dashbox>
              <div className="dashbox-icon">👥</div>
              <h3 className="dashbox-title">Manage Users</h3>
              <p className="dashbox-description">View, edit, and delete user accounts.</p>
              <Link to="/admin/users" className="dashbox-link">Go to Users</Link>
            </Dashbox>

            <Dashbox>
              <div className="dashbox-icon">📦</div>
              <h3 className="dashbox-title">Manage Parcels</h3>
              <p className="dashbox-description">Oversee all parcel shipments and their statuses.</p>
              <Link to="/admin/parcels" className="dashbox-link">Go to Parcels</Link>
            </Dashbox>

            <Dashbox>
              <div className="dashbox-icon">💬</div>
              <h3 className="dashbox-title">Support Requests</h3>
              <p className="dashbox-description">Manage user support inquiries and provide solutions.</p>
              <Link to="/admin/support" className="dashbox-link">View Requests</Link>
            </Dashbox>

            <Dashbox>
              <div className="dashbox-icon">⭐</div>
              <h3 className="dashbox-title">Manage Reviews</h3>
              <p className="dashbox-description">Oversee and moderate all user reviews.</p>
              <Link to="/admin/reviews" className="dashbox-link">Manage Reviews</Link>
            </Dashbox>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
