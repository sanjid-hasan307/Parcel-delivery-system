import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { notifySuccess, notifyError } from '@/utils/toast';
import '@/styles/FormPage.css'; 
import '@/styles/CommonTitleBox.css';

const CreateParcelRequestPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    parcelDetails: {
      itemType: '',
      description: '',
      weight: '',
      weightUnit: 'kg',
      totalItem: '', // ADDED THIS
      specialHandling: [],
    },
    pickupLocation: { address: '', city: '', postalCode: '' },
    destinationLocation: { address: '', city: '', postalCode: '' },
    deliveryTimeframe: { pickupStartDate: '', pickupEndDate: '', deliveryStartDate: '', deliveryEndDate: '', },
    offerPrice: '',
    contactInfo: { phone: '', email: '' },
  });

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      const user = JSON.parse(userInfo);
      setFormData((prevData) => ({
        ...prevData,
        contactInfo: { phone: user.phoneNumber || '', email: user.email || '' },
      }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name.includes('.')) {
      const parts = name.split('.');
      if (parts[0] === 'parcelDetails') {
        if (parts[1] === 'specialHandling') {
          setFormData((prevData) => ({
            ...prevData,
            parcelDetails: {
              ...prevData.parcelDetails,
              specialHandling: checked
                ? [...prevData.parcelDetails.specialHandling, value]
                : prevData.parcelDetails.specialHandling.filter((item) => item !== value),
            },
          }));
        } else { 
          setFormData((prevData) => ({
            ...prevData,
            parcelDetails: {
              ...prevData.parcelDetails,
              [parts[1]]: value,
            },
          }));
        }
      } else if (parts[0] === 'pickupLocation' || parts[0] === 'destinationLocation' || parts[0] === 'deliveryTimeframe' || parts[0] === 'contactInfo') {
        setFormData((prevData) => ({
          ...prevData,
          [parts[0]]: {
            ...prevData[parts[0]],
            [parts[1]]: value,
          },
        }));
      }
    } else { 
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = JSON.parse(localStorage.getItem('userInfo')).token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      await axios.post('/api/parcel-requests', formData, config);
      notifySuccess('Parcel request created successfully!');
      navigate('/sender/my-parcels');
    } catch (error) {
      notifyError(error.response.data.message || 'Failed to create parcel request.');
    }
  };

  return (
    <div className="dashboard-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">Create New Parcel Request</h1>
          <p className="common-subtitle">Fill out the form to create a new parcel delivery request.</p>
        </div>
        <div className="form-page-container">
          <div className="form-card">
            <form onSubmit={handleSubmit} className="form-grid">
         
              <div className="form-section">
                <div className="form-section-header">Parcel Details</div>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="itemType">Item Type</label>
                    <input type="text" id="itemType" name="parcelDetails.itemType" value={formData.parcelDetails.itemType} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea id="description" name="parcelDetails.description" value={formData.parcelDetails.description} onChange={handleChange}></textarea>
                  </div>
                  <div className="form-group-inline">
                    <div className="form-group">
                      <label htmlFor="weight">Weight</label>
                      <input type="number" id="weight" name="parcelDetails.weight" value={formData.parcelDetails.weight} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="weightUnit">Unit</label>
                      <select id="weightUnit" name="parcelDetails.weightUnit" value={formData.parcelDetails.weightUnit} onChange={handleChange}>
                        <option value="kg">kg</option>
                        <option value="lbs">lbs</option>
                      </select>
                    </div>
                  </div>
                  {/* ADDED THIS */}
                  <div className="form-group">
                    <label htmlFor="totalItem">Total Item</label>
                    <input type="number" id="totalItem" name="parcelDetails.totalItem" value={formData.parcelDetails.totalItem} onChange={handleChange} required />
                  </div>
                  {/* REMOVED DIMENSIONS AND DECLARED VALUE */}
                  <div className="form-group">
                    <label>Special Handling</label>
                    <div>
                      <input type="checkbox" id="fragile" name="parcelDetails.specialHandling" value="Fragile" onChange={handleChange} />
                      <label htmlFor="fragile">Fragile</label>
                    </div>
                    <div>
                      <input type="checkbox" id="perishable" name="parcelDetails.specialHandling" value="Perishable" onChange={handleChange} />
                      <label htmlFor="perishable">Perishable</label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-section">
                <div className="form-section-header">Pickup Location</div>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="pickupAddress">Address</label>
                    <input type="text" id="pickupAddress" name="pickupLocation.address" value={formData.pickupLocation.address} onChange={handleChange} required />
                  </div>
                  <div className="form-group-inline">
                    <div className="form-group">
                      <label htmlFor="pickupCity">City</label>
                      <input type="text" id="pickupCity" name="pickupLocation.city" value={formData.pickupLocation.city} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="pickupPostalCode">Postal Code</label>
                      <input type="text" id="pickupPostalCode" name="pickupLocation.postalCode" value={formData.pickupLocation.postalCode} onChange={handleChange} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-section">
                <div className="form-section-header">Destination Location</div>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="destinationAddress">Address</label>
                    <input type="text" id="destinationAddress" name="destinationLocation.address" value={formData.destinationLocation.address} onChange={handleChange} required />
                  </div>
                  <div className="form-group-inline">
                    <div className="form-group">
                      <label htmlFor="destinationCity">City</label>
                      <input type="text" id="destinationCity" name="destinationLocation.city" value={formData.destinationLocation.city} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="destinationPostalCode">Postal Code</label>
                      <input type="text" id="destinationPostalCode" name="destinationLocation.postalCode" value={formData.destinationLocation.postalCode} onChange={handleChange} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-section">
                <div className="form-section-header">Delivery Timeframe</div>
                <div className="form-grid">
                  <div className="form-group-inline">
                    <div className="form-group">
                      <label htmlFor="pickupStartDate">Pickup Start Date</label>
                      <input type="date" id="pickupStartDate" name="deliveryTimeframe.pickupStartDate" value={formData.deliveryTimeframe.pickupStartDate} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="pickupEndDate">Pickup End Date</label>
                      <input type="date" id="pickupEndDate" name="deliveryTimeframe.pickupEndDate" value={formData.deliveryTimeframe.pickupEndDate} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="form-group-inline">
                    <div className="form-group">
                      <label htmlFor="deliveryStartDate">Delivery Start Date</label>
                      <input type="date" id="deliveryStartDate" name="deliveryTimeframe.deliveryStartDate" value={formData.deliveryTimeframe.deliveryStartDate} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="deliveryEndDate">Delivery End Date</label>
                      <input type="date" id="deliveryEndDate" name="deliveryTimeframe.deliveryEndDate" value={formData.deliveryTimeframe.deliveryEndDate} onChange={handleChange} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-section">
                <div className="form-section-header">Offer Price</div>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="offerPrice">Price</label>
                    <input type="number" id="offerPrice" name="offerPrice" value={formData.offerPrice} onChange={handleChange} required />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <div className="form-section-header">Contact Information</div>
                <div className="form-grid">
                  <div className="form-group-inline">
                    <div className="form-group">
                      <label htmlFor="contactPhone">Phone</label>
                      <input type="text" id="contactPhone" name="contactInfo.phone" value={formData.contactInfo.phone} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contactEmail">Email</label>
                      <input type="email" id="contactEmail" name="contactInfo.email" value={formData.contactInfo.email} onChange={handleChange} />
                    </div>
                  </div>
                </div>
              </div>

              <button type="submit" className="submit-button">Create Request</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateParcelRequestPage;