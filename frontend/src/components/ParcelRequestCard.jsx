import React, { useState } from 'react';
import axios from 'axios';
import { downloadPdf } from './PdfGenerator';
import { Link } from 'react-router-dom';
import ParcelDetailsModal from './ParcelDetailsModal'; 
import '@/styles/CommonCard.css';
import '@/styles/ParcelCardSender.css';
import '@/styles/ParcelCardTraveler.css';

const ParcelRequestCard = ({ request, showActions = true, onAccept, onUpdateStatus, onDelete, isSenderView = false, isTravelerView = false }) => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const currentUserId = userInfo ? userInfo._id : null;
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false); 

  const handleStatusUpdate = async (parcelId, newStatus) => {
    try {
      await onUpdateStatus(parcelId, newStatus);

      if (newStatus === 'delivered') {
        const userToken = userInfo ? userInfo.token : null;
        if (userToken) {
          const config = {
            headers: {
              Authorization: `Bearer ${userToken}`,
            },
          };
          const { data: updatedUserData } = await axios.get('/api/users/profile', config);
          localStorage.setItem('userInfo', JSON.stringify(updatedUserData));
        }
      }
    } catch (error) {
      console.error('Error updating status or fetching user data:', error);
    }
  };

  const handleOpenDetailsModal = () => { 
    setIsDetailsModalOpen(true);
  };

  const handleCloseDetailsModal = () => { 
    setIsDetailsModalOpen(false);
  };

  const isSender = request.sender && request.sender._id && currentUserId && request.sender._id.toString() === currentUserId.toString();
  const isTraveler = request.traveler && request.traveler._id && currentUserId && request.traveler._id.toString() === currentUserId.toString();

  const parcelData = {
    senderName: request.sender.firstName + ' ' + request.sender.lastName,
    senderEmail: request.sender.email,
    senderPhone: request.sender.phoneNumber,
    recipientName: 'Not specified',
    pickupAddress: request.pickupLocation.address + ', ' + request.pickupLocation.city,
    dropoffAddress: request.destinationLocation.address + ', ' + request.destinationLocation.city,
    parcelSize: request.parcelDetails.itemType,
    parcelWeight: request.parcelDetails.weight + ' ' + request.parcelDetails.weightUnit,
    status: request.status,
  };

  const travelerData = request.traveler ? {
    name: request.traveler.firstName + ' ' + request.traveler.lastName,
    email: request.traveler.email,
    phone: request.traveler.phoneNumber,
  } : null;

  const deliveriesData = [
    {
        id: request._id,
        status: request.status,
        estimatedDelivery: new Date(request.deliveryTimeframe.deliveryStartDate).toLocaleDateString(),
    },
  ];

  const cardClassName = `common-card ${isSenderView ? 'parcel-card-sender' : ''} ${isTravelerView ? 'parcel-card-traveler' : ''}`;

  return (
    <div className={cardClassName}>
      <div className="common-card-header">
        <h3 className="common-card-title">Parcel Request</h3>
        <p className="common-card-subtitle">Status: <span className={`common-card-role status-${request.status}`}>{request.status}</span></p>
      </div>

      <div className="common-card-body">
        <div className="common-card-item">
          <span className="common-card-label">From:</span>
          <span className="common-card-value">{request.pickupLocation.address}, {request.pickupLocation.city}</span>
        </div>
        <div className="common-card-item">
          <span className="common-card-label">To:</span>
          <span className="common-card-value">{request.destinationLocation.address}, {request.destinationLocation.city}</span>
        </div>
        <div className="common-card-item">
          <span className="common-card-label">Item Type:</span>
          <span className="common-card-value">{request.parcelDetails.itemType}</span>
        </div>
        <div className="common-card-item">
          <span className="common-card-label">Weight:</span>
          <span className="common-card-value">{request.parcelDetails.weight} {request.parcelDetails.weightUnit}</span>
        </div>
        <div className="common-card-item">
          <span className="common-card-label">Offer Price:</span>
          <span className="common-card-value">৳{request.offerPrice}</span>
        </div>
        <div className="common-card-item">
          <span className="common-card-label">Pickup Date:</span>
          <span className="common-card-value">{new Date(request.deliveryTimeframe.pickupStartDate).toLocaleDateString()}</span>
        </div>
        <div className="common-card-item">
          <span className="common-card-label">Delivery Date:</span>
          <span className="common-card-value">{new Date(request.deliveryTimeframe.deliveryStartDate).toLocaleDateString()}</span>
        </div>
        {request.sender && (
          <div className="common-card-item">
            <span className="common-card-label">Sender:</span>
            <span className="common-card-value">{request.sender.firstName} {request.sender.lastName}</span>
          </div>
        )}
        {request.traveler && (
          <div className="common-card-item">
            <span className="common-card-label">Traveler:</span>
            <span className="common-card-value">{request.traveler.firstName} {request.traveler.lastName}</span>
          </div>
        )}
      </div>

      {showActions && (
        <div className="common-card-actions">
          {request.status === 'pending' && !isSender && (
            <button onClick={() => onAccept(request._id)} className="common-card-button edit-profile">Accept Request</button>
          )}
          {request.status === 'accepted' && isTraveler && (
            <button onClick={() => handleStatusUpdate(request._id, 'in-transit')} className="common-card-button edit-profile">Mark In-Transit</button>
          )}
          {request.status === 'in-transit' && isTraveler && (
            <button onClick={() => handleStatusUpdate(request._id, 'delivered')} className="common-card-button edit-profile">Mark Delivered</button>
          )}
          {request.status === 'pending' && isSender && (
            <button onClick={() => handleStatusUpdate(request._id, 'cancelled')} className="common-card-button logout">Cancel Request</button>
          )}
        </div>
      )}

      <div className="common-card-actions common-card-actions-bottom">
        <button onClick={handleOpenDetailsModal} className="common-card-button">
          See Full Details
        </button>
        <button onClick={() => downloadPdf('parcel', { parcel: request, deliveries: deliveriesData })} className="common-card-button">
          Download PDF
        </button>
      </div>

      <ParcelDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={handleCloseDetailsModal}
        parcel={request}
      />
    </div>
  );
};

export default ParcelRequestCard;