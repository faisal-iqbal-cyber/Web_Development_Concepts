import React, { useState } from 'react';
import './SellPropStyle.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Header from './Header';
import { useNavigate, useLocation } from 'react-router-dom';
import backImg from './pictures/LOG.jpg';

const SellingProperty = () => {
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
    price: '',
    currentlyLiving: 'Yes',
    status: 'For Sale',
    carPort: 'Yes',
    sellerId: sellerId
  });

  const [propertyId, setPropertyId] = useState('');
  const [errors, setErrors] = useState({});

  const provinces = ['Punjab', 'Sindh', 'KPK', 'Balochistan'];
  const cities = ['Lahore', 'Karachi', 'Gujranwala', 'Faisalabad', 'Multan', 'Islamabad', 'Okara', 'Rawalpindi', 'Gujrat', 'Sialkot', 'Bahawalpur'];
  const amenitiesList = ['Parking', 'Parks', 'Schools', 'Hospitals', 'Swimming', 'Gym', 'Playground', 'Spa'];
  const unitAreas = ['5 Marla', '10 Marla', '1 Kanal', '2 Kanal'];
  const cityCodes = {
    Lahore: 'LHR',
    Karachi: 'KHI',
    Gujranwala: 'GRW',
    Faisalabad: 'FSD',
  };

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
      'beds', 'washrooms', 'price',
    ];

    const newErrors = {};
    requiredFields.forEach((field) => {
      if (!formData[field] || formData[field].toString().trim() === '') {
        newErrors[field] = 'This field is required.';
      }
    });

    
    // if (formData.id) {
    //   const cityCode = cityCodes[formData.city] || 'XXX';
    //   const idPattern = new RegExp(`^${cityCode}-[a-zA-Z0-9]{3,10}$`);
    //   if (!idPattern.test(formData.id)) {
    //     newErrors.id = `Registration ID must be in the format ${cityCode}-[Alphanumeric] (e.g., ${cityCode}-123ABC, 3-10 characters after the hyphen).`;
    //   }
    // }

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

    if (formData.price) {
      const priceValue = Number(formData.price);
      if (isNaN(priceValue)) {
        newErrors.price = 'Price must be a number.';
      } else if (priceValue < 1000000 || priceValue > 500000000) {
        newErrors.price = 'Price must be between 1,000 and 500,000,000.';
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

    try {
      console.log('Submitting property data:', formData);
      const response = await fetch('http://localhost:8080/api/selling-property/sell-property', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        console.log('Property submitted successfully, backend response:', result);
        const fetchedPropertyId = result.propertyId;

        if (!fetchedPropertyId) {
          alert('Property ID not returned from server.');
          return;
        }

        setPropertyId(fetchedPropertyId);
        localStorage.setItem('propertyId', fetchedPropertyId);

        alert('Property submitted successfully!');
        navigate('/Exterior', { state: { from: 'selling', propertyId: fetchedPropertyId, role, sellerId } });
      } else {
        console.error('Submission error:', result);
        alert(result.message || 'Failed to submit property.');
      }
    } catch (error) {
      console.error('Server error:', error);
      alert('Server error: Unable to submit property. Please try again later.');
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
        <Header />
        <div className="outer_container" style={{ marginTop: -350, marginLeft: 20 }}>
          <div className="form-wrapper">
            <div className="form-container">
              <h1 style={{ color: '#f28c38', fontWeight: 'bold' }}>Selling Property Details:</h1>
              <form onSubmit={handleSubmit} className="p-4">
                <div className="card section-card">
                  <h4 style={{ color: 'black' }}>
                    <i className="bi bi-person section-icon" style={{ color: '#f28c38' }}></i> Owner Information
                  </h4>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" style={{ color: 'black' }}>
                        Name: <span className="text-danger">*</span>
                      </label>
                      <input name="name" value={formData.name} onChange={handleChange} className="form-control" />
                      {errors.name && <span className="text-danger small">{errors.name}</span>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" style={{ color: 'black' }}>
                        Registration ID: <span className="text-danger">*</span>
                      </label>
                      <input name="id" value={formData.id} onChange={handleChange} className="form-control" maxLength={10} />
                      {errors.id && <span className="text-danger small">{errors.id}</span>}
                    </div>
                  </div>
                </div>

                <div className="card section-card">
                  <h4 style={{ color: 'black' }}>
                    <i className="bi bi-geo-alt section-icon" style={{ color: '#f28c38' }}></i> Property Location
                  </h4>
                  <div className="row g-3">
                    <div className="col-md-4">
                      <label className="form-label" style={{ color: 'black' }}>Province<span className="text-danger">*</span></label>
                      <select name="province" value={formData.province} onChange={handleChange} className="form-select">
                        {provinces.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-4">
                      <label className="form-label" style={{ color: 'black' }}>District<span className="text-danger">*</span></label>
                      <input name="district" value={formData.district} onChange={handleChange} className="form-control" maxLength={25} />
                      {errors.district && <span className="text-danger small">{errors.district}</span>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label" style={{ color: 'black' }}>City<span className="text-danger">*</span></label>
                      <select name="city" value={formData.city} onChange={handleChange} className="form-select">
                        {cities.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="row g-3 mt-3">
                    <div className="col-md-4">
                      <label className="form-label" style={{ color: 'black' }}>
                        Street Number <span className="text-danger">*</span>
                      </label>
                      <input name="streetNumber" value={formData.streetNumber} onChange={handleChange} className="form-control" maxLength={3} />
                      {errors.streetNumber && <span className="text-danger small">{errors.streetNumber}</span>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label" style={{ color: 'black' }}>
                        House/Plot Number <span className="text-danger">*</span>
                      </label>
                      <input name="houseNumber" value={formData.houseNumber} onChange={handleChange} className="form-control" maxLength={3} />
                      {errors.houseNumber && <span className="text-danger small">{errors.houseNumber}</span>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label" style={{ color: 'black' }}>
                        Postal Code <span className="text-danger">*</span>
                      </label>
                      <input name="postalCode" value={formData.postalCode} onChange={handleChange} className="form-control" maxLength={5} />
                      {errors.postalCode && <span className="text-danger small">{errors.postalCode}</span>}
                    </div>
                  </div>
                </div>

                <div className="card section-card">
                  <h4 style={{ color: 'black' }}>
                    <i className="bi bi-house section-icon" style={{ color: '#f28c38' }}></i> Property Details
                  </h4>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" style={{ color: 'black', fontWeight: 'bold' }}>
                        Property Type <span className="text-danger">*</span>
                      </label>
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
                      <label className="form-label" style={{ color: 'black', fontWeight: 'bold' }}>
                        Unit Area <span className="text-danger">*</span>
                      </label>
                      <select name="unitArea" value={formData.unitArea} onChange={handleChange} className="form-select">
                        <option value="">Select Area</option>
                        {unitAreas.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                      {errors.unitArea && <span className="text-danger small">{errors.unitArea}</span>}
                    </div>
                  </div>
                  <div className="row g-3 mt-3">
                    <div className="col-md-4">
                      <label className="form-label" style={{ color: 'black' }}>
                        Stories <span className="text-danger">*</span>
                      </label>
                      <input name="stories" value={formData.stories} onChange={handleChange} className="form-control" maxLength={2} />
                      {errors.stories && <span className="text-danger small">{errors.stories}</span>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label" style={{ color: 'black' }}>
                        Bedrooms <span className="text-danger">*</span>
                      </label>
                      <input name="beds" value={formData.beds} onChange={handleChange} className="form-control" maxLength={3} />
                      {errors.beds && <span className="text-danger small">{errors.beds}</span>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label" style={{ color: 'black' }}>
                        Washrooms <span className="text-danger">*</span>
                      </label>
                      <input name="washrooms" value={formData.washrooms} onChange={handleChange} className="form-control" maxLength={3} />
                      {errors.washrooms && <span className="text-danger small">{errors.washrooms}</span>}
                    </div>
                  </div>
                  <div className="mt-3">
                    <label className="form-label" style={{ color: 'black', fontWeight: 'bold' }}>Select Amenities</label>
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
                    <i className="bi bi-currency-dollar section-icon" style={{ color: '#f28c38' }}></i> Price & Status
                  </h4>
                  <div className="row g-3">
                    <div className="col-md-4">
                      <label className="form-label" style={{ color: 'black' }}>
                        Property Price (PKR) <span className="text-danger">*</span>
                      </label>
                      <input
                        name="price"
                        value={formData.price}
                        maxLength={9}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Enter price (1,000000 - 500,000,000)"
                      />
                      {errors.price && <span className="text-danger small">{errors.price}</span>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label" style={{ color: 'black' }}>Status<span className="text-danger">*</span></label>
                      <select name="status" value={formData.status} onChange={handleChange} className="form-select">
                        <option value="For Sale">For Sale</option>
                      </select>
                    </div>
                    <div className="col-md-4">
                      <label className="form-label" style={{ color: 'black' }}>Car Port<span className="text-danger">*</span></label>
                      <select name="carPort" value={formData.carPort} onChange={handleChange} className="form-select">
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2" style={{ backgroundColor: '#f28c38' }}>Submit</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellingProperty;