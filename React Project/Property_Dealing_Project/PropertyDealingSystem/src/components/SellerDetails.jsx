import React, { useState } from 'react';
import backImg from './pictures/LOG.jpg';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';


function SellerDetails() {
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();
  const { role } = useLocation().state || {};
  console.log('The role is', role);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    cnic: '',
    province: '',
    purpose: '',
    phoneNumber: '',
    city: '',
    streetNo: '',
    houseNo: '',
    postalCode: '',
  });
  const [sellerId, setSellerId] = useState('');

  const formatCNIC = (value) => {
    const cleanedValue = value.replace(/\D/g, '');
    let formattedValue = '';
    if (cleanedValue.length > 0) {
      formattedValue = cleanedValue.slice(0, 5);
    }
    if (cleanedValue.length > 5) {
      formattedValue += '-' + cleanedValue.slice(5, 12);
    }
    if (cleanedValue.length > 12) {
      formattedValue += '-' + cleanedValue.slice(12, 13);
    }
    return formattedValue;
  };

  const formatPhoneNumber = (value) => {
    const cleanedValue = value.replace(/\D/g, '');

    if (cleanedValue.length === 0) {
      return '';
    }

    let formattedValue = '03';
    if (cleanedValue.length > 2) {
      formattedValue += cleanedValue.slice(2, 4);
    }
    if (cleanedValue.length > 4) {
      formattedValue += '-' + cleanedValue.slice(4, 11);
    }

    return formattedValue;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'cnic') {
      setFormData({ ...formData, [name]: formatCNIC(value) });
      return;
    }

    if (name === 'phoneNumber') {
      setFormData({ ...formData, [name]: formatPhoneNumber(value) });
      return;
    }

    if ((name === 'firstName' || name === 'lastName' || name === 'city') && /[^A-Za-z ]/.test(value)) {
      alert('Only alphabets and spaces are allowed for names.');
      return;
    }

    if ((name === 'houseNo' || name === 'streetNo' || name === 'postalCode') && /[^0-9]/.test(value)) {
      alert('Only Numbers are allowed for house number, street number, and postal code.');
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, cnic, province, purpose, phoneNumber, city, streetNo, houseNo, postalCode } = formData;

    if (!firstName || !lastName || !email || !cnic || !province || !phoneNumber || !city || !streetNo || !houseNo || !postalCode) {
      setErrorMessage('Please fill all fields.');
      return;
    }

    if (!/^\d{5}-\d{7}-\d{1}$/.test(cnic)) {
      setErrorMessage('Enter a valid CNIC (XXXXX-XXXXXXX-X).');
      return;
    }

    if (!/^03\d{2}-\d{7}$/.test(phoneNumber)) {
      setErrorMessage('Phone number must be in the format 03XX-XXXXXXX.');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setErrorMessage('You must be logged in to submit seller details.');
        navigate('/Login');
        return;
      }

      const response = await axios.post(
        'http://localhost:8080/seller/sellerDetails',
        {
          firstName,
          lastName,
          email,
          cnic,
          province,
          purpose,
          phoneNumber,
          city,
          streetNo,
          houseNo,
          postalCode,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 201) {
        console.log('Backend response:', response.data);
        const fetchedSellerId = response.data.sellerId;
        if (!fetchedSellerId) {
          setErrorMessage('Seller ID not returned from server.');
          return;
        }

        setSellerId(fetchedSellerId);
        localStorage.setItem('sellerId', fetchedSellerId);

        alert('Seller registered successfully');
        if (purpose === 'Sell') {
          navigate('/SellingProperty', { state: { sellerId: fetchedSellerId, role } });
        } else if (purpose === 'Rent') {
          navigate('/RentingProperty', { state: { sellerId: fetchedSellerId, role } });
        } else {
          setErrorMessage('Please select a valid purpose (Sell or Rent).');
        }
      }
    } catch (error) {
      console.error('Error during registration:', error);
      setErrorMessage(error.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div
      style={{
        backgroundImage: `url(${backImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
  className="overlay"
  style={{
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    minHeight: '100vh',
    width: '100vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: '150px', 
    boxSizing: 'border-box',
  }}
>

       <div className="w-100 d-flex justify-content-center px-3">
  <div className="col-12" style={{ maxWidth: '900px' }}>

              <div
  className="card p-4 p-md-5 shadow-lg bg-opacity-75 rounded-4"
  style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', width: '100%', marginBottom:'50px' }}
>

                <h2 className="text-center mb-4 fw-bold" style={{ color: '#ffaf03' }}>
                  Seller's Details
                </h2>
                <form className="row g-3" onSubmit={handleSubmit}>
                  <div className="col-12 col-md-6">
                    <label className="form-label fw-bold" style={{ color: 'white' }}>First name:</label>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="Enter First Name"
                      className="form-control"
                      maxLength={25}
                      required
                      style={{ color: 'black', fontWeight: 'bold' }}
                      value={formData.firstName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label fw-bold" style={{ color: 'white' }}>Last name:</label>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Enter Last Name"
                      maxLength={25}
                      required
                      className="form-control"
                      style={{ color: 'black', fontWeight: 'bold' }}
                      value={formData.lastName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label fw-bold" style={{ color: 'white' }}>Email:</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="Enter Email"
                      className="form-control"
                      style={{ color: 'black', fontWeight: 'bold' }}
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label fw-bold" style={{ color: 'white' }}>CNIC Number:</label>
                    <input
                      type="text"
                      name="cnic"
                      placeholder="XXXXX-XXXXXXX-X"
                      required
                      maxLength={15}
                      className="form-control"
                      style={{ color: 'black', fontWeight: 'bold' }}
                      value={formData.cnic}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label fw-bold" style={{ color: 'white' }}>Province:</label>
                    <select
                      name="province"
                      className="form-select"
                      required
                      style={{ color: 'black', fontWeight: 'bold' }}
                      value={formData.province}
                      onChange={handleChange}
                    >
                      <option value="" style={{ color: 'black'}}>
                        Select
                      </option>
                      <option value="Punjab" style={{ color: 'black', fontWeight: 'bold' }}>
                        Punjab
                      </option>
                      <option value="Sindh" style={{ color: 'black', fontWeight: 'bold' }}>
                        Sindh
                      </option>
                      <option value="Balochistan" style={{ color: 'black', fontWeight: 'bold' }}>
                        Balochistan
                      </option>
                      <option value="KhyberPakhtunhwa" style={{ color: 'black', fontWeight: 'bold' }}>
                        KhyberPakhtunhwa
                      </option>
                    </select>
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label fw-bold" style={{ color: 'white' }}>Purpose:</label>
                    <select
                      name="purpose"
                      className="form-select"
                      style={{ color: 'black', fontWeight: 'bold' }}
                      onChange={handleChange}
                      required
                      value={formData.purpose}
                    >
                      <option value="" style={{ color: 'black',}}>
                        Select
                      </option>
                      <option value="Sell" style={{ color: 'black', fontWeight: 'bold' }}>
                        Sell
                      </option>
                      <option value="Rent" style={{ color: 'black', fontWeight: 'bold' }}>
                        Rent
                      </option>
                    </select>
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label fw-bold" style={{ color: 'white' }}>Phone Number:</label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      placeholder="03XX-XXXXXXX"
                      required
                      className="form-control"
                      style={{ color: 'black', fontWeight: 'bold' }}
                      value={formData.phoneNumber}
                      maxLength={12}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label fw-bold" style={{ color: 'white' }}>City:</label>
                    <select
                      name="city"
                      className="form-select"
                      style={{ color: 'black', fontWeight: 'bold' }}
                      value={formData.city}
                      required
                      onChange={handleChange}
                    >
                      <option value="" style={{ color: 'white', fontWeight: 'bold' }}>
                        Select
                      </option>
                      <option value="Lahore" style={{ color: 'black', fontWeight: 'bold' }}>
                        Lahore
                      </option>
                      <option value="Gujranwala" style={{ color: 'black', fontWeight: 'bold' }}>
                        Gujranwala
                      </option>
                      <option value="Sialkot" style={{ color: 'black', fontWeight: 'bold' }}>
                        Sialkot
                      </option>
                      <option value="Peshawar" style={{ color: 'black', fontWeight: 'bold' }}>
                        Peshawar
                      </option>
                      <option value="Multan" style={{ color: 'black', fontWeight: 'bold' }}>
                        Multan
                      </option>
                      <option value="Islamabad" style={{ color: 'black', fontWeight: 'bold' }}>
                        Islamabad
                      </option>
                      <option value="Quetta" style={{ color: 'black', fontWeight: 'bold' }}>
                        Quetta
                      </option>
                      <option value="Karachi" style={{ color: 'black', fontWeight: 'bold' }}>
                        Karachi
                      </option>
                      <option value="Wazirabad" style={{ color: 'black', fontWeight: 'bold' }}>
                        Wazirabad
                      </option>
                      <option value="Bahawalpur" style={{ color: 'black', fontWeight: 'bold' }}>
                        Bahawalpur
                      </option>
                    </select>
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label fw-bold" style={{ color: 'white' }}>Street No.</label>
                    <input
                      type="text"
                      name="streetNo"
                      placeholder="Enter Street Number"
                      className="form-control"
                      required
                      maxLength={3}
                      style={{ color: 'black', fontWeight: 'bold' }}
                      value={formData.streetNo}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label fw-bold" style={{ color: 'white' }}>House No.</label>
                    <input
                      type="text"
                      name="houseNo"
                      placeholder="Enter House Number"
                      className="form-control"
                      required
                      maxLength={3}
                      style={{ color: 'black', fontWeight: 'bold' }}
                      value={formData.houseNo}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label fw-bold" style={{ color: 'white' }}>Postal Code:</label>
                    <input
                      type="text"
                      name="postalCode"
                      placeholder="Enter Postal Code"
                      className="form-control"
                      required
                      maxLength={5}
                      style={{ color: 'black', fontWeight: 'bold' }}
                      value={formData.postalCode}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn w-100 mt-3 fw-bolder"
                      style={{ color: 'black', backgroundColor: '#ffc107' }}
                    >
                      Next
                    </button>
                    {errorMessage && <p className="text-danger mt-2">{errorMessage}</p>}
                    {sellerId && <p className="text-success mt-2">Fetched Seller ID: {sellerId}</p>}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}

export default SellerDetails;