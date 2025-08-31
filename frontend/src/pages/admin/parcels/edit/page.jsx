import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { notifySuccess, notifyError } from '@/utils/toast';
import '@/styles/FormPage.css';

const AdminEditParcelPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    parcelDetails: {
      itemType: '',
      description: '',
      weight: '',
      weightUnit: 'kg',
      dimensions: { length: '', width: '', height: '' },
      dimensionUnit: 'cm',
      declaredValue: '',
      specialHandling: [],
    },
    pickupLocation: { address: '', city: '', postalCode: '' },
    destinationLocation: { address: '', city: '', postalCode: '' },
    deliveryTimeframe: { pickupStartDate: '', pickupEndDate: '', deliveryStartDate: '', deliveryEndDate: '' },
    offerPrice: '',
    status: '',
    contactInfo: { phone: '', email: '' },
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchParcelRequest = async () => {
      try {
        const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
        const config = {
          headers: {
            Authorization: `Bearer ${adminInfo.token}`,
          },
        };
        const { data } = await axios.get(`/api/parcel-requests/${id}`, config);
        setFormData({
          parcelDetails: {
            itemType: data.parcelDetails.itemType || '',
            description: data.parcelDetails.description || '',
            weight: data.parcelDetails.weight || '',
            weightUnit: data.parcelDetails.weightUnit || 'kg',
            dimensions: {
              length: data.parcelDetails.dimensions?.length || '',
              width: data.parcelDetails.dimensions?.width || '',
              height: data.parcelDetails.dimensions?.height || '',
            },
            dimensionUnit: data.parcelDetails.dimensionUnit || 'cm',
            declaredValue: data.parcelDetails.declaredValue || '',
            specialHandling: data.parcelDetails.specialHandling || [],
          },
          pickupLocation: {
            address: data.pickupLocation.address || '',
            city: data.pickupLocation.city || '',
            postalCode: data.pickupLocation.postalCode || '',
          },
          destinationLocation: {
            address: data.destinationLocation.address || '',
            city: data.destinationLocation.city || '',
            postalCode: data.destinationLocation.postalCode || '',
          },
          deliveryTimeframe: {
            pickupStartDate: data.deliveryTimeframe.pickupStartDate ? new Date(data.deliveryTimeframe.pickupStartDate).toISOString().split('T')[0] : '',
            pickupEndDate: data.deliveryTimeframe.pickupEndDate ? new Date(data.deliveryTimeframe.pickupEndDate).toISOString().split('T')[0] : '',
            deliveryStartDate: data.deliveryTimeframe.deliveryStartDate ? new Date(data.deliveryTimeframe.deliveryStartDate).toISOString().split('T')[0] : '',
            deliveryEndDate: data.deliveryTimeframe.deliveryEndDate ? new Date(data.deliveryTimeframe.deliveryEndDate).toISOString().split('T')[0] : '',
          },
          offerPrice: data.offerPrice || '',
          status: data.status || '',
          contactInfo: {
            phone: data.contactInfo?.phone || '',
            email: data.contactInfo?.email || '',
          },
        });
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch parcel request for editing.');
        notifyError(err.response?.data?.message || 'Failed to fetch parcel request for editing.');
        setLoading(false);
      }
    };

    fetchParcelRequest();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      if (parent === 'parcelDetails' && child.includes('dimensions')) {
        const [dimParent, dimChild] = name.split('.');
        setFormData((prevData) => ({
          ...prevData,
          parcelDetails: {
            ...prevData.parcelDetails,
            dimensions: {
              ...prevData.parcelDetails.dimensions,
              [dimChild]: value,
            },
          },
        }));
      } else if (parent === 'parcelDetails' && child === 'specialHandling') {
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
          [parent]: {
            ...prevData[parent],
            [child]: value,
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
      const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
      const config = {
        headers: {
          Authorization: `Bearer ${adminInfo.token}`,
        },
      };
      await axios.put(`/api/parcel-requests/${id}`, formData, config);
      notifySuccess('Parcel request updated successfully!');
      navigate('/admin/parcels');
    } catch (err) {
      notifyError(err.response?.data?.message || 'Failed to update parcel request.');
    }
  };

  if (loading) {
    return <div className="form-page-container"><h1 className="form-title">Loading parcel request...</h1></div>;
  }

  if (error) {
    return <div className="form-page-container"><h1 className="form-title">Error: {error}</h1></div>;
  }

  return (
    <div className="form-page-container">
      <div className="form-card">
        <h1 className="form-title">Edit Parcel Request</h1>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-section-header">Parcel Details</div>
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
          <div className="form-group-inline">
            <div className="form-group">
              <label htmlFor="length">Length</label>
              <input type="number" id="length" name="parcelDetails.dimensions.length" value={formData.parcelDetails.dimensions.length} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="width">Width</label>
              <input type="number" id="width" name="parcelDetails.dimensions.width" value={formData.parcelDetails.dimensions.width} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="height">Height</label>
              <input type="number" id="height" name="parcelDetails.dimensions.height" value={formData.parcelDetails.dimensions.height} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="dimensionUnit">Unit</label>
              <select id="dimensionUnit" name="parcelDetails.dimensionUnit" value={formData.parcelDetails.dimensionUnit} onChange={handleChange}>
                <option value="cm">cm</option>
                <option value="inches">inches</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="declaredValue">Declared Value</label>
            <input type="number" id="declaredValue" name="parcelDetails.declaredValue" value={formData.parcelDetails.declaredValue} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Special Handling</label>
            <div>
              <input type="checkbox" id="fragile" name="parcelDetails.specialHandling" value="Fragile" checked={formData.parcelDetails.specialHandling.includes('Fragile')} onChange={handleChange} />
              <label htmlFor="fragile">Fragile</label>
            </div>
            <div>
              <input type="checkbox" id="perishable" name="parcelDetails.specialHandling" value="Perishable" checked={formData.parcelDetails.specialHandling.includes('Perishable')} onChange={handleChange} />
              <label htmlFor="perishable">Perishable</label>
            </div>
          </div>

          <div className="form-section-header">Pickup Location</div>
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

          <div className="form-section-header">Destination Location</div>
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

          <div className="form-section-header">Delivery Timeframe</div>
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

          <div className="form-section-header">Offer Price</div>
          <div className="form-group">
            <label htmlFor="offerPrice">Price</label>
            <input type="number" id="offerPrice" name="offerPrice" value={formData.offerPrice} onChange={handleChange} required />
          </div>

          <div className="form-section-header">Status</div>
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" value={formData.status} onChange={handleChange}>
              <option value="pending">Pending</option>
              <option value="accepted">Accepted</option>
              <option value="in-transit">In-Transit</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          
          <div className="form-section-header">Contact Information</div>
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

          <button type="submit" className="submit-button">Update Request</button>
        </form>
      </div>
    </div>
  );
};

export default AdminEditParcelPage;
