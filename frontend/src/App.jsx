import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoginPage from './pages/login/page.jsx';
import RegisterPage from './pages/register/page.jsx';
import AdminLoginPage from './pages/admin/login/page.jsx';
import AdminDashboardPage from './pages/admin/dashboard/page.jsx';
import SenderDashboardPage from './pages/sender/dashboard/page.jsx';
import TravelerDashboardPage from './pages/traveler/dashboard/page.jsx';
import AdminUsersPage from './pages/admin/users/page.jsx';
import AdminSupportPage from './pages/admin/support/page.jsx';
import CreateParcelRequestPage from './pages/sender/create-parcel/page.jsx';
import SenderParcelRequestsPage from './pages/sender/my-parcels/page.jsx';
import TravelerAvailableParcelsPage from './pages/traveler/parcels/page.jsx';
import TravelerMyDeliveriesPage from './pages/traveler/deliveries/page.jsx';
import AdminManageParcelsPage from './pages/admin/parcels/page.jsx';
import AdminEditParcelPage from './pages/admin/parcels/edit/page.jsx';
import AdminReviewsPage from './pages/admin/reviews/page.jsx';
import TravelerSearchParcelsPage from './pages/traveler/search-parcels/page.jsx';
import SenderCarryWaveCardPage from './pages/sender/carrywave-card/page.jsx';
import TravelerCarryWaveCardPage from './pages/traveler/carrywave-card/page.jsx';
import SubmitReviewPage from './pages/sender/review/submit/page.jsx';
import ViewReviewsPage from './pages/sender/review/view/page.jsx';
import TravelerSubmitReviewPage from './pages/traveler/review/submit/page.jsx';
import TravelerViewReviewsPage from './pages/traveler/review/view/page.jsx';
import UserDetailsPage from './pages/common/user-details/page.jsx';
import RewardsPage from './pages/traveler/rewards/page.jsx';
import AboutPage from './pages/about/page.jsx';
import SupportPage from './pages/support/page.jsx';
import Toast from './components/Toast';
import './App.css';


function App() {
  return (
    <Router>
      <Toast />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/users" element={<AdminUsersPage />} />
            <Route path="/admin/support" element={<AdminSupportPage />} />
            <Route path="/admin/parcels" element={<AdminManageParcelsPage />} />
            <Route path="/admin/parcels/edit/:id" element={<AdminEditParcelPage />} />
            <Route path="/admin/reviews" element={<AdminReviewsPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/sender/dashboard" element={<SenderDashboardPage />} />
            <Route path="/sender/create-parcel" element={<CreateParcelRequestPage />} />
            <Route path="/sender/my-parcels" element={<SenderParcelRequestsPage />} />
            <Route path="/sender/carrywave-card" element={<SenderCarryWaveCardPage />} />
            <Route path="/sender/review/submit" element={<SubmitReviewPage />} />
            <Route path="/sender/review/view" element={<ViewReviewsPage />} />
           
            <Route path="/traveler/dashboard" element={<TravelerDashboardPage />} />
            <Route path="/traveler/parcels" element={<TravelerAvailableParcelsPage />} />
            <Route path="/traveler/deliveries" element={<TravelerMyDeliveriesPage />} />
            <Route path="/traveler/search-parcels" element={<TravelerSearchParcelsPage />} />
            <Route path="/traveler/carrywave-card" element={<TravelerCarryWaveCardPage />} />
            <Route path="/traveler/review/submit" element={<TravelerSubmitReviewPage />} />
            <Route path="/traveler/review/view" element={<TravelerViewReviewsPage />} />
            <Route path="/traveler/rewards" element={<RewardsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/user-details" element={<UserDetailsPage />} />
           
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;