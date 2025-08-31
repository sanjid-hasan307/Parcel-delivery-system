import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '@/styles/FormPage.css';
import '@/styles/CommonTitleBox.css';

const TravelerSearchParcelsPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useState({
    originCity: '',
    departureDate: '',
    addressKeyword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchParams((prevParams) => ({
      ...prevParams,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const query = new URLSearchParams(searchParams).toString();
    navigate(`/traveler/parcels?${query}`);
  };

  return (
    <div className="dashboard-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">Search Parcels by Route</h1>
          <p className="common-subtitle">Find parcels that match your travel plans.</p>
        </div>
        <div className="form-page-container">
          <div className="form-card">
            <form onSubmit={handleSubmit} className="form-grid">
              <div className="form-group">
                <label htmlFor="originCity">Origin City</label>
                <input type="text" id="originCity" name="originCity" value={searchParams.originCity} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="departureDate">Departure Date</label>
                <input type="date" id="departureDate" name="departureDate" value={searchParams.departureDate} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="addressKeyword">Address Keyword</label>
                <input type="text" id="addressKeyword" name="addressKeyword" value={searchParams.addressKeyword} onChange={handleChange} />
              </div>
              <button type="submit" className="submit-button">Search Parcels</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelerSearchParcelsPage;