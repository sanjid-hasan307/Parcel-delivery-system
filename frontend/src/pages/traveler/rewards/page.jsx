import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { notifyError } from '@/utils/toast';
import '@/styles/Rewards.css';
import '@/styles/CommonTitleBox.css';

const RewardsPage = () => {
  const [rewardHistory, setRewardHistory] = useState([]);
  const [dailyPoints, setDailyPoints] = useState(0);
  const [bonusAwardedToday, setBonusAwardedToday] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const token = userInfo?.token;

  useEffect(() => {
    fetchRewardsData();
  }, []);

  const fetchRewardsData = async () => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      const historyRes = await axios.get('/api/rewards/history', config);
      setRewardHistory(historyRes.data);

      const dailyPointsRes = await axios.get('/api/rewards/daily-points', config);
      setDailyPoints(dailyPointsRes.data.totalDailyPoints);
      setBonusAwardedToday(dailyPointsRes.data.bonusAwardedToday);

    } catch (err) {
      setError(err.response && err.response.data.message
        ? err.response.data.message
        : err.message);
      notifyError('Failed to fetch rewards data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">Rewards Program</h1>
          <p className="common-subtitle">Earn points and redeem exciting bonuses!</p>
        </div>

        <div className="rewards-page">
          {loading ? (
            <p>Loading rewards data...</p>
          ) : error ? (
            <p className="error-message">Error: {error}</p>
          ) : (
            <>
              <div className="rewards-summary">
                <div className="summary-card">
                  <h3>Your Current Coins</h3>
                  <p className="points-display">{userInfo?.coins || 0} <small>coins</small></p>
                  <p className="description">Your total available balance.</p>
                </div>
                <div className="summary-card">
                  <h3>Points Earned Today</h3>
                  <p className="points-display">{dailyPoints} <small>points</small></p>
                  <p className="description">You need 30 points for a 200 Taka bonus.</p>
                  {bonusAwardedToday && <p className="bonus-status">Bonus awarded today!</p>}
                </div>
              </div>

              <div className="rewards-history">
                <h2>Reward History</h2>
                {rewardHistory.length === 0 ? (
                  <p>No reward history found yet.</p>
                ) : (
                  <div className="history-table-container">
                    <table className="history-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Type</th>
                          <th>Description</th>
                          <th>Points</th>
                          <th>Amount (Taka)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rewardHistory.map((item) => (
                          <tr key={item._id}>
                            <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                            <td>{item.type.replace('_', ' ').replace(/\b\w/g, char => char.toUpperCase())}</td>
                            <td>{item.description}</td>
                            <td>{item.points > 0 ? `+${item.points}` : '-'}</td>
                            <td>{item.amount > 0 ? `+${item.amount}` : '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RewardsPage;