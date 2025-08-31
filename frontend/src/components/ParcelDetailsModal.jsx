import React from 'react';
import '@/styles/ParcelDetailsModal.css'; 

const ParcelDetailsModal = ({ isOpen, onClose, parcel }) => {
  if (!isOpen || !parcel) return null;

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose}>&times;</button>
        <h2 className="modal-title">Parcel Details</h2>

        <div className="details-grid">
          <div className="details-section">
            <h3>Parcel Information</h3>
            <p><strong>Item Type:</strong> {parcel.parcelDetails.itemType}</p>
            <p><strong>Description:</strong> {parcel.parcelDetails.description || 'N/A'}</p>
            <p><strong>Weight:</strong> {parcel.parcelDetails.weight} {parcel.parcelDetails.weightUnit}</p>
            {parcel.parcelDetails.totalItem && <p><strong>Total Item:</strong> {parcel.parcelDetails.totalItem}</p>}
            
            {parcel.parcelDetails.dimensions && parcel.parcelDetails.dimensions.length && (
              <p><strong>Dimensions:</strong> {parcel.parcelDetails.dimensions.length}x{parcel.parcelDetails.dimensions.width}x{parcel.parcelDetails.dimensions.height} {parcel.parcelDetails.dimensionUnit}</p>
            )}
            {parcel.parcelDetails.declaredValue && <p><strong>Declared Value:</strong> {parcel.parcelDetails.declaredValue}</p>}
            <p><strong>Special Handling:</strong> {parcel.parcelDetails.specialHandling && parcel.parcelDetails.specialHandling.length > 0 ? parcel.parcelDetails.specialHandling.join(', ') : 'None'}</p>
          </div>

          <div className="details-section">
            <h3>Locations & Timeframe</h3>
            <p><strong>Pickup:</strong> {parcel.pickupLocation.address}, {parcel.pickupLocation.city}</p>
            <p><strong>Destination:</strong> {parcel.destinationLocation.address}, {parcel.destinationLocation.city}</p>
            <p><strong>Pickup Date:</strong> {new Date(parcel.deliveryTimeframe.pickupStartDate).toLocaleDateString()}</p>
            <p><strong>Delivery Date:</strong> {new Date(parcel.deliveryTimeframe.deliveryStartDate).toLocaleDateString()}</p>
          </div>

          <div className="details-section">
            <h3>Pricing & Status</h3>
            <p><strong>Offer Price:</strong> ৳{parcel.offerPrice}</p>
            <p><strong>Status:</strong> {parcel.status}</p>
          </div>

          <div className="details-section">
            <h3>Contact Info</h3>
            <p><strong>Phone:</strong> {parcel.contactInfo.phone || 'N/A'}</p>
            <p><strong>Email:</strong> {parcel.contactInfo.email || 'N/A'}</p>
          </div>

          {parcel.sender && (
            <div className="details-section">
              <h3>Sender</h3>
              <p><strong>Name:</strong> {parcel.sender.firstName} {parcel.sender.lastName}</p>
              <p><strong>Email:</strong> {parcel.sender.email}</p>
              <p><strong>Phone:</strong> {parcel.sender.phoneNumber}</p>
            </div>
          )}

          {parcel.traveler && (
            <div className="details-section">
              <h3>Traveler</h3>
              <p><strong>Name:</strong> {parcel.traveler.firstName} {parcel.traveler.lastName}</p>
              <p><strong>Email:</strong> {parcel.traveler.email}</p>
              <p><strong>Phone:</strong> {parcel.traveler.phoneNumber}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ParcelDetailsModal;