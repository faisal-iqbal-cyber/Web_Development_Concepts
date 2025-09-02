import React, { useState } from 'react';
import './RentingProperty.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useNavigate, useLocation } from 'react-router-dom';
import backImg from './pictures/LOG.jpg';

const RentingProperty = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { role, sellerId } = location.state || {};
  console.log('Role:', role, 'SellerId:', sellerId);

  const [formData, setFormData] = useState({
    name: '',
    id: '',
    province: 'Punjab',
    district: '',
    city: 'Lahore',
    streetNumber: '',
    houseNumber: '',
    postalCode: '',
    propertyType: '',
    unitArea: '',
    stories: '',
    amenities: [],
    beds: '',
    washrooms: '',
    minPrice: '',
    maxPrice: '',
    currentlyLiving: 'Yes',
    status: 'For Rent',
    carPort: 'Yes',
    sellerId:sellerId
  });

  const [errors, setErrors] = useState({});

  const provinces = ['Punjab', 'Sindh', 'KPK', 'Balochistan'];
  const cities = ['Lahore', 'Karachi', 'Gujranwala', 'Faisalabad', 'Multan', 'Islamabad', 'Okara', 'Rawalpindi', 'Gujrat', 'Sialkot', 'Bahawalpur'];
  const cityCodes = {
    Lahore: 'LHR',
    Karachi: 'KHI',
    Gujranwala: 'GRW',
    Faisalabad: 'FSD',
  };
  const amenitiesList = ['Parking', 'Parks', 'Schools', 'Hospitals', 'Swimming', 'Gym', 'Playground', 'Spa'];
  const unitAreas = ['5 Marla', '10 Marla', '1 Kanal', '2 Kanal'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleAmenityChange = (e) => {
    const { value, checked } = e.target;
    const updated = checked
      ? [...formData.amenities, value]
      : formData.amenities.filter((item) => item !== value);
    setFormData((prev) => ({ ...prev, amenities: updated }));
  };

  const validateForm = () => {
    const requiredFields = [
      'name', 'id', 'district', 'streetNumber', 'houseNumber',
      'postalCode', 'propertyType', 'unitArea', 'stories',
      'beds', 'washrooms', 'minPrice', 'maxPrice',
    ];

    const newErrors = {};
    requiredFields.forEach((field) => {
      if (!formData[field] || formData[field].toString().trim() === '') {
        newErrors[field] = 'This field is required.';
      }
    });

   
    if (formData.id) {
      const cityCode = cityCodes[formData.city] || 'XXX';
      const idPattern = new RegExp(`^${cityCode}-[a-zA-Z0-9]{3,10}$`);
      if (!idPattern.test(formData.id)) {
        newErrors.id = `Registration ID must be in the format ${cityCode}-[Alphanumeric] (e.g., ${cityCode}-123ABC, 3-10 characters after the hyphen).`;
      }
    }

    if (formData.district && !/^[a-zA-Z\s]+$/.test(formData.district)) {
      newErrors.district = 'District must contain only alphabets and spaces.';
    }

    if (formData.streetNumber && !/^\d+$/.test(formData.streetNumber)) {
      newErrors.streetNumber = 'Street number must be a positive integer.';
    }

    if (formData.houseNumber && !/^\d+$/.test(formData.houseNumber)) {
      newErrors.houseNumber = 'House number must be a positive integer.';
    }

    if (formData.postalCode && !/^\d{5}$/.test(formData.postalCode)) {
      newErrors.postalCode = 'Postal code must be exactly 5 digits.';
    }

    if (formData.beds && !/^\d+$/.test(formData.beds)) {
      newErrors.beds = 'Bedrooms must be a positive integer.';
    }

    if (formData.washrooms && !/^\d+$/.test(formData.washrooms)) {
      newErrors.washrooms = 'Washrooms must be a positive integer.';
    }

    if (formData.stories && !/^\d+$/.test(formData.stories)) {
      newErrors.stories = 'Stories must be a positive integer.';
    }

  
    if (formData.minPrice) {
      const minPrice = Number(formData.minPrice);
      if (isNaN(minPrice) || minPrice < 25000) {
        newErrors.minPrice = 'Minimum price must be a number and at least 25000.';
      }
    }

    if (formData.maxPrice) {
      const maxPrice = Number(formData.maxPrice);
      if (isNaN(maxPrice) || maxPrice > 500000) {
        newErrors.maxPrice = 'Maximum price must be a number and not exceed 500,000.';
      } else if (formData.minPrice && Number(formData.minPrice) >= maxPrice) {
        newErrors.maxPrice = 'Maximum price must be greater than minimum price.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      alert('Please fill all required fields correctly.');
      return;
    }

    if (!sellerId) {
      alert('Seller ID is missing. Please try again from the signup page.');
      navigate('/Signup', { state: { role: 'seller' } });
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('You must be logged in to submit property details.');
        navigate('/Login');
        return;
      }

      const response = await fetch('http://localhost:8080/api/renting-property/rent-property', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ ...formData}),
      });

      const result = await response.json();

      if (response.ok) {
        const fetchedPropertyId = result.propertyId || formData.id;
        alert('Property submitted successfully!');
        navigate('/Exterior', { state: { from: 'renting', propertyId: fetchedPropertyId, role, sellerId } });
      } else {
        alert(result.message || 'Failed to submit property.');
      }
    } catch (error) {
      console.error('Server error:', error);
      alert(`Server error: Unable to submit property. ${error.message}`);
    }
  };

  return (
    <div
      className="sell-bg"
      style={{
        backgroundImage: `url(${backImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div className="overlay">
        <div className="outer_container" style={{ marginLeft: "auto", marginRight: "auto", marginTop: "-300px"}}>
          <div className="form-wrapper">
            <div className="form-container">
              <h1 style={{ color: '#f28c38', fontWeight: 'bold' }}>Renting Property Details:</h1>
              <form onSubmit={handleSubmit} className="p-4">
                <div className="card section-card">
                  <h4 style={{ color: 'black' }}>
                    <i className="bi bi-person section-icon" style={{ color: '#f28c38', fontWeight: 'bold' }}></i> Owner Information
                  </h4>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Name <span className="text-danger">*</span></label>
                      <input name="name" value={formData.name} onChange={handleChange} className="form-control" />
                      {errors.name && <span className="text-danger small">{errors.name}</span>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Registration ID <span className="text-danger">*</span></label>
                      <input
                        name="id"
                        value={formData.id}
                        maxLength={10}
                        onChange={handleChange}
                        className="form-control"
                        placeholder={`${cityCodes[formData.city] || 'XXX'}-123ABC`}
                      />
                      {errors.id && <span className="text-danger small">{errors.id}</span>}
                    </div>
                  </div>
                </div>

                <div className="card section-card">
                  <h4 style={{ color: 'black' }}>
                    <i className="bi bi-geo-alt section-icon" style={{ color: '#f28c38', fontWeight: 'bold' }}></i> Property Location
                  </h4>
                  <div className="row g-3">
                    <div className="col-md-4">
                      <label className="form-label">Province <span className="text-danger">*</span></label>
                      <select name="province" value={formData.province} onChange={handleChange} className="form-select">
                        {provinces.map((p) => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">District <span className="text-danger">*</span></label>
                      <input name="district" value={formData.district} onChange={handleChange} className="form-control" maxlength = {25}/>
                      {errors.district && <span className="text-danger small">{errors.district}</span>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">City <span className="text-danger">*</span></label>
                      <select name="city" value={formData.city} onChange={handleChange} className="form-select">
                        {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="row g-3 mt-3">
                    <div className="col-md-4">
                      <label className="form-label">Street Number <span className="text-danger">*</span></label>
                      <input name="streetNumber" value={formData.streetNumber} onChange={handleChange} className="form-control" maxlength ={3}/>
                      {errors.streetNumber && <span className="text-danger small">{errors.streetNumber}</span>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">House/Plot Number <span className="text-danger">*</span></label>
                      <input name="houseNumber" value={formData.houseNumber} onChange={handleChange} className="form-control" maxLength={3}/>
                      {errors.houseNumber && <span className="text-danger small">{errors.houseNumber}</span>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">Postal Code <span className="text-danger">*</span></label>
                      <input name="postalCode" value={formData.postalCode} onChange={handleChange} className="form-control" maxLength={5} />
                      {errors.postalCode && <span className="text-danger small">{errors.postalCode}</span>}
                    </div>
                  </div>
                </div>

                <div className="card section-card">
                  <h4 style={{ color: 'black' }}>
                    <i className="bi bi-house section-icon" style={{ color: '#f28c38', fontWeight: 'bold' }}></i> Property Details
                  </h4>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" style={{ fontWeight: 'bold' }}>Property Type <span className="text-danger">*</span></label>
                      <div className="form-check">
                        <input
                          type="radio"
                          name="propertyType"
                          value="Residential"
                          onChange={handleChange}
                          className="form-check-input"
                          checked={formData.propertyType === 'Residential'}
                        />
                        <label className="form-check-label">Residential</label>
                      </div>
                      <div className="form-check">
                        <input
                          type="radio"
                          name="propertyType"
                          value="Commercial"
                          onChange={handleChange}
                          className="form-check-input"
                          checked={formData.propertyType === 'Commercial'}
                        />
                        <label className="form-check-label">Commercial</label>
                      </div>
                      <div className="form-check">
                        <input
                          type="radio"
                          name="propertyType"
                          value="Industrial"
                          onChange={handleChange}
                          className="form-check-input"
                          checked={formData.propertyType === 'Industrial'}
                        />
                        <label className="form-check-label">Industrial</label>
                      </div>
                      {errors.propertyType && <span className="text-danger small">{errors.propertyType}</span>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" style={{ fontWeight: 'bold' }}>Unit Area <span className="text-danger">*</span></label>
                      <select name="unitArea" value={formData.unitArea} onChange={handleChange} className="form-select">
                        <option value="">Select Area</option>
                        {unitAreas.map((a) => <option key={a} value={a}>{a}</option>)}
                      </select>
                      {errors.unitArea && <span className="text-danger small">{errors.unitArea}</span>}
                    </div>
                  </div>
                  <div className="row g-3 mt-3">
                    <div className="col-md-4">
                      <label className="form-label">Stories <span className="text-danger">*</span></label>
                      <input name="stories" value={formData.stories} onChange={handleChange} className="form-control" maxLength={2} />
                      {errors.stories && <span className="text-danger small">{errors.stories}</span>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">Bedrooms <span className="text-danger">*</span></label>
                      <input name="beds" value={formData.beds} onChange={handleChange} className="form-control" maxLength={2} />
                      {errors.beds && <span className="text-danger small">{errors.beds}</span>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">Washrooms <span className="text-danger">*</span></label>
                      <input name="washrooms" value={formData.washrooms} onChange={handleChange} className="form-control" maxLength={2} />
                      {errors.washrooms && <span className="text-danger small">{errors.washrooms}</span>}
                    </div>
                  </div>
                  <div className="mt-3">
                    <label className="form-label" style={{ fontWeight: 'bold' }}>Select Amenities</label>
                    <div className="row">
                      {amenitiesList.map((item) => (
                        <div className="col-md-3 form-check" key={item}>
                          <input
                            type="checkbox"
                            value={item}
                            checked={formData.amenities.includes(item)}
                            onChange={handleAmenityChange}
                            className="form-check-input"
                          />
                          <label className="form-check-label">{item}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="card section-card">
                  <h4 style={{ color: 'black' }}>
                    <i className="bi bi-currency-dollar section-icon" style={{ color: '#f28c38', fontWeight: 'bold' }}></i> Price & Status
                  </h4>
                  <div className="row g-3">
                    <div className="col-md-4">
                      <label className="form-label">Minimum Price (PKR) <span className="text-danger">*</span></label>
                      <input
                        name="minPrice"
                        value={formData.minPrice}
                        onChange={handleChange}
                        className="form-control"
                        type="number"
                        placeholder="Enter min price (1,000+)"
                      />
                      {errors.minPrice && <span className="text-danger small">{errors.minPrice}</span>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">Maximum Price (PKR) <span className="text-danger">*</span></label>
                      <input
                        name="maxPrice"
                        value={formData.maxPrice}
                        onChange={handleChange}
                        className="form-control"
                        type="number"
                        placeholder="Enter max price"
                      />
                      {errors.maxPrice && <span className="text-danger small">{errors.maxPrice}</span>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">Are you currently living in the property?</label>
                      <select name="currentlyLiving" value={formData.currentlyLiving} onChange={handleChange} className="form-select">
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>
                  </div>
                  <div className="row g-3 mt-3">
                    <div className="col-md-4">
                      <label className="form-label">Status</label>
                      <select name="status" value={formData.status} onChange={handleChange} className="form-select">
                        <option value="For Rent">For Rent</option>
                      </select>
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">Car Port</label>
                      <select name="carPort" value={formData.carPort} onChange={handleChange} className="form-select">
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2" style={{ backgroundColor: '#f28c38' }}>
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RentingProperty;