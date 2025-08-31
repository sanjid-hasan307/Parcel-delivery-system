import React from 'react';
import '../styles/TransactionHistoryModal.css';
import TransactionHistory from './TransactionHistory';

const TransactionHistoryModal = ({ onClose }) => {
  console.log('TransactionHistoryModal rendered.');
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Transaction History</h2>
          <button onClick={onClose} className="close-btn">&times;</button>
        </div>
        <div className="modal-body">
          <TransactionHistory />
        </div>
      </div>
    </div>
  );
};

export default TransactionHistoryModal;
