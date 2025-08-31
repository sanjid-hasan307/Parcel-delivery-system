import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import CarryWaveCard from '@/components/CarryWaveCard.jsx';
import TransactionHistory from '@/components/TransactionHistory.jsx';
import { notifySuccess, notifyError } from '@/utils/toast';
import '@/styles/CommonCard.css';
import '@/styles/Dashboard.css';
import '@/styles/CommonTitleBox.css';

const SenderCarryWaveCardPage = () => {
  const [user, setUser] = useState(null);
  const [topupAmount, setTopupAmount] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      const userInfoString = localStorage.getItem('userInfo');
      const userInfo = JSON.parse(userInfoString);
      if (userInfo && userInfo.token) {
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await axios.get('/api/users/profile', config);
        const mergedUserInfo = { ...userInfo, ...data };
        setUser(mergedUserInfo);
        localStorage.setItem('userInfo', JSON.stringify(mergedUserInfo));
      } else {
        setUser(null);
        navigate('/');
      }
    };

    fetchUserData();

    window.addEventListener('focus', fetchUserData);

    return () => {
      window.removeEventListener('focus', fetchUserData);
    };
  }, []);

  const handleTopup = async () => {
    const topupAmountValue = parseFloat(topupAmount);

    if (isNaN(topupAmountValue) || topupAmountValue <= 0) {
      notifyError("Please enter a positive amount for top-up.");
      return;
    }

    if (topupAmountValue > 50000) {
      notifyError("You cannot top up more than 50,000 at once.");
      return;
    }

    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    
    if (!userInfo || !userInfo.token) {
      notifyError('User not authenticated. Please log in again.');
      navigate('/');
      return;
    }
    const config = {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    };
    try {
      const { data } = await axios.post('/api/transactions/topup', { amount: topupAmountValue }, config);
      const updatedUser = { ...user, coins: data.coins };
      setUser(updatedUser);
      localStorage.setItem('userInfo', JSON.stringify(updatedUser));
      setTopupAmount('');
      notifySuccess('Top-up successful!');
      const { data: freshUserData } = await axios.get('/api/users/profile', config);
      const mergedFreshUserData = { ...userInfo, ...freshUserData };
      setUser(mergedFreshUserData);
      localStorage.setItem('userInfo', JSON.stringify(mergedFreshUserData));
    } catch (error) {
      notifyError(error.response?.data?.message || 'Failed to top-up.');
    }
  };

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
            {user && user.role === 'sender' && (
              <div className="topup-section">
                <h3>Top Up Your Balance</h3>
                <div className="topup-input-group">
                  <input
                    type="number"
                    placeholder="Enter amount"
                    value={topupAmount}
                    onChange={(e) => setTopupAmount(e.target.value)}
                  />
                  <button onClick={handleTopup} className="btn-primary">Top Up</button>
                </div>
              </div>
            )}
          </div>
          <TransactionHistory />
        </div>
      </div>
    </div>
  );
};

export default SenderCarryWaveCardPage;
