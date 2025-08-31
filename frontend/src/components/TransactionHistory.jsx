import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { downloadPdf } from './PdfGenerator';
import '../styles/TransactionHistory.css';

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactionHistory = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await axios.get('/api/transactions/history', config);
        setTransactions(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch transaction history', error);
        setLoading(false);
      }
    };

    fetchTransactionHistory();
  }, []);

  if (loading) {
    return <div>Loading transaction history...</div>;
  }

  return (
    <div className="transaction-history">
      <h3>Transaction History</h3>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Amount</th>
            <th>From/To</th>
            <th>Download</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx._id}>
              <td>{new Date(tx.createdAt).toLocaleDateString()}</td>
              <td>{tx.type}</td>
              <td className={tx.type === 'payment-received' || tx.type === 'top-up' ? 'amount-credit' : 'amount-debit'}>
                {tx.type === 'payment-received' || tx.type === 'top-up' ? '+' : '-'}{tx.amount}
              </td>
              <td>
                {tx.relatedUser ? (
                  <>
                    <p><strong>Name:</strong> {tx.relatedUser.firstName} {tx.relatedUser.lastName}</p>
                    <p><strong>Email:</strong> {tx.relatedUser.email}</p>
                    <p><strong>Phone:</strong> {tx.relatedUser.phoneNumber}</p>
                  </>
                ) : 'N/A'}
              </td>
              <td>
                <button onClick={() => downloadPdf('transaction', tx)} className="download-tx-btn">Download</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionHistory;
