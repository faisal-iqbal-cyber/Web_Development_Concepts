import React, { useEffect, useState } from 'react';
import backImg from './pictures/house.jpg';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';


function PayByMobile() {
  const [errorMessage, setErrorMessage] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const { propertyId, sellerId, role, featureRate, featurePurpose  , buyerId , price} = location.state || {};

  const [mobileNumber, setMobileNumber] = useState('03');
  const [purpose, setPurpose] = useState(role === 'seller' ? featurePurpose || '' : 'buy');

  console.log('PayByMobile received:', { propertyId, sellerId, role, featureRate, featurePurpose });
  

  const formatMobileNumber = (value) => {
  
    const digits = value.replace(/[^0-9]/g, '');
 
    let formatted = '03';
    const afterPrefix = digits.startsWith('03') ? digits.slice(2) : digits;

   
    if (afterPrefix.length > 0) {
      formatted += afterPrefix.slice(0, 2);
      if (afterPrefix.length > 2) {
        formatted += '-' + afterPrefix.slice(2, 9);
      }
    }

    return formatted;
  };

  const handleChange = (e) => {
    const value = e.target.value;
  
    if (value.length < 2 || /[^0-9-]/.test(value.replace('03', '').replace('-', ''))) {
      setErrorMessage('Mobile number must start with "03" and contain only digits.');
      return;
    }

    const formattedValue = formatMobileNumber(value);
    setMobileNumber(formattedValue);

    const digitsOnly = formattedValue.replace('-', '');
    if (digitsOnly.length === 11) {
      setErrorMessage('');
    } else {
      setErrorMessage('Mobile number must be 11 digits (e.g., 03XX-XXXXXXX).');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const digitsOnly = mobileNumber.replace('-', '');
    if (!mobileNumber || digitsOnly.length !== 11) {
      setErrorMessage('Enter a valid mobile number (e.g., 03XX-XXXXXXX).');
      return;
    }
    if (!purpose) {
      setErrorMessage('Purpose is required.');
      return;
    }

    try {
      const payload = {
        propertyId,
        payment: Number(role === 'seller' ? featureRate : price),
        purpose,
        method: 'mobile',
        role,
        ...(role === 'seller' ? { sellerId  , featurePurpose} : { buyerId }),
      };

      const response = await axios.post(
        role === 'seller'
          ? 'http://localhost:8080/feature/featureProperty'
          : 'http://localhost:8080/transaction/transactionCreate',
        payload
      );

      if (response.status === 201) {
        alert(role === 'seller' ? 'Property featured successfully' : 'Transaction successful');
        navigate('/FeedbackForm', { state: { role, sellerId, buyerId } });
      }
    } catch (error) {
      console.error('Error:', error);
      setErrorMessage(error.response?.data.error || (role === 'seller' ? 'Property featuring failed' : 'Transaction failed'));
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
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.55)',
          height: '100%',
          width: '100%',
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          
        }}
      >
        <div className="container mt-5" style={{ minHeight: '100vh', width: '100%', paddingTop: "100px", paddingBottom:'50px' }}>
          <div className="row justify-content-center text-start mx-auto" style={{ minHeight: '100%', width: '55%' }}>
            <div className="col-md-6 my-auto mx-auto" style={{ width: '100%' }}>
              <div
                className="card p-4 shadow-sm mx-auto"
                style={{
                  maxWidth: '800px',
                  width: '100%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(5px)',
                }}
              >
                <h2 className="mb-4 fw-bold mx-auto" style={{ color: '#ffaf03' }}>
                  Pay By Mobile Account
                </h2>
                {errorMessage && <p className="text-danger mt-2">{errorMessage}</p>}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="mobileNumber" className="form-label fw-bold mt-3" style={{ color: 'white' , marginRight : 410 }}>
                      Mobile Number
                    </label>
                    <input
                      type="text"
                      id="mobileNumber"
                      name="mobileNumber"
                      className="form-control"
                      style={{ color: 'black', fontWeight: 'bold' }}
                      placeholder="03XX-XXXXXXX"
                      onChange={handleChange}
                      value={mobileNumber}
                      maxLength={12} 
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="payment" className="form-label fw-bold mt-3" style={{ color: 'white' , marginRight : 470  }}>
                      Payment
                    </label>
                    <input
                      type="text"
                      id="payment"
                      name="payment"
                      className="form-control"
                      style={{ color: 'black', fontWeight: 'bold' }}
                      value={featureRate || ''}
                      readOnly
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="purpose" className="form-label fw-bold mt-3" style={{ color: 'white' , marginRight : 470 }}>
                      Purpose
                    </label>
                    {role === 'seller' ? (
                      <select
                        className="form-select"
                        style={{ color: 'black', fontWeight: 'bold', height: '38px' }}
                        onChange={(e) => setPurpose(e.target.value)}
                        value={purpose}
                        required
                        name="purpose"
                      >
                        <option value="" style={{ color: 'black', fontWeight: 'bold' }}>Select Purpose</option>
                        <option value="featured" style={{ color: 'black', fontWeight: 'bold' }}>Featured</option>
                        <option value="commission" style={{ color: 'black', fontWeight: 'bold' }}>Commission</option>
                        <option value="transaction" style={{ color: 'black', fontWeight: 'bold' }}>Transaction</option>
                      </select>
                    ) : (
                      <input
                        className="form-control"
                        style={{ color: 'black', fontWeight: 'bold', height: '38px' }}
                        value="Buy"
                        readOnly
                        name="purpose"
                      />
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn w-100 mt-3 fw-bolder"
                    style={{ textDecoration: 'none', color: 'white', backgroundColor: '#ffc107' }}
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PayByMobile;