import React, { useState } from 'react';
import '../styles/TopupModal.css';

import { notifyError } from '../utils/toast';

const TopupModal = ({ onTopup, onClose }) => {
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const topupAmount = parseFloat(amount);

    if (isNaN(topupAmount) || topupAmount <= 0) {
      notifyError("Please enter a positive amount for top-up.");
      return;
    }

    if (topupAmount > 50000) {
      notifyError("You cannot top up more than 50,000 at once.");
      return;
    }

    onTopup(topupAmount);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Top Up Your Balance</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary">Top Up</button>
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TopupModal;
