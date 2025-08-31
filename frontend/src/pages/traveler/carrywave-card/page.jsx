import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import CarryWaveCard from '@/components/CarryWaveCard.jsx';
import TransactionHistory from '@/components/TransactionHistory.jsx';
import '@/styles/CommonCard.css';
import '@/styles/Dashboard.css';
import '@/styles/CommonTitleBox.css';

const TravelerCarryWaveCardPage = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      let userInfo = null;
      try {
        userInfo = JSON.parse(localStorage.getItem('userInfo'));
      } catch (e) {
        console.error("Error parsing userInfo from localStorage:", e);
      }

      if (userInfo && userInfo.token) {
        console.log("User info found in localStorage, fetching profile...");
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        try {
          const { data } = await axios.get('/api/users/profile', config);
          const mergedUserInfo = { ...userInfo, ...data };
          setUser(mergedUserInfo);
          localStorage.setItem('userInfo', JSON.stringify(mergedUserInfo));
          console.log("User profile fetched and updated.");
        } catch (error) {
          console.error("Failed to fetch user profile:", error);
          setUser(null);
          localStorage.removeItem('userInfo');
          navigate('/');
        }
      } else {
        console.log("User info not found or token missing in localStorage, redirecting to login.");
        setUser(null);
        localStorage.removeItem('userInfo');
        navigate('/');
      }
    };

    fetchUserData();

    window.addEventListener('focus', fetchUserData);

    return () => {
      window.removeEventListener('focus', fetchUserData);
    };
  }, []);

  if (!user) {
    return <div className="flex justify-center items-center min-h-screen text-xl">No user data available. Please log in.</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">CarryWave Card</h1>
          <p className="common-subtitle">Your virtual card for seamless transactions.</p>
        </div>
        <div>
          <div className="dashbio">
            <CarryWaveCard user={user} />
          </div>
          <TransactionHistory />
        </div>
      </div>
    </div>
  );
};

export default TravelerCarryWaveCardPage;
