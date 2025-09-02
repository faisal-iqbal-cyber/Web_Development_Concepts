import React, { useEffect, useState } from 'react';
import backImg from './pictures/house.jpg';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

function PayByBank() {
  const [errorMessage, setErrorMessage] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const { propertyId, sellerId, role, featureRate, featurePurpose , buyerId , price } = location.state || {};

  const [formData, setFormData] = useState({
    cardName: '',
    cardNum: '',
    expireMM: '',
    expireYY: '',
    cvc: '',
    purpose: role === 'seller' ? featurePurpose || '' : 'buy',
    payment: role === 'seller' ? featureRate || '' : price || '',
  });

  
    console.log('PayByBank received:', { propertyId, sellerId, role, featureRate, featurePurpose , buyerId , price});
   

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'cardName' && /[^A-Za-z ]/.test(value)) {
      setErrorMessage('Only alphabets and spaces are allowed for names.');
      return;
    }
    if ((name === 'cardNum' || name === 'cvc') && /[^0-9]/.test(value)) {
      setErrorMessage('Only numbers are allowed for card number and CVC.');
      return;
    }
    setFormData({ ...formData, [name]: value });
    setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { cardName, cardNum, expireMM, expireYY, cvc, purpose, payment } = formData;

    if (!cardName || !cardNum || !expireMM || !expireYY || !cvc || !purpose || !payment) {
      setErrorMessage('Please fill all fields.');
      return;
    }

    if (cardNum.length !== 16 || (cvc.length !== 3 && cvc.length !== 4)) {
      setErrorMessage('Enter valid card number and CVC.');
      return;
    }

    try {
      const payload = {
        propertyId,
        cardName,
        cardNum,
        expireMM,
        expireYY,
        cvc,
        payment: Number(payment),
        purpose,
        method: 'bank',
        role, 
        ...(role === 'seller' ? { sellerId , featurePurpose} : { buyerId}), 
      };

      console.log('Payload being sent:', payload); 

      const response = await axios.post(
        role === 'seller'
          ? 'http://localhost:8080/feature/featureProperty'
          : 'http://localhost:8080/transaction/transactionCreate',
        payload
      );

      if (response.status === 201) {
        alert(role === 'seller' ? 'Property featured successfully' : 'Transaction successful');
        navigate('/FeedbackForm', { state: { role, sellerId, propertyId , buyerId } });
      }
    } catch (error) {
      console.error('Error:', error.response?.data || error.message);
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
        height: '100%',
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
        <div className="container mt-5" style={{ minHeight: '100vh', width: '100%', paddingBottom:"50px" ,paddingTop: '80px'}}>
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
                  Pay By Bank Account
                </h2>
                {errorMessage && <p className="text-danger mt-2">{errorMessage}</p>}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="cardName" className="form-label fw-bold mt-3" style={{ color: 'white', marginRight: 450 }}>
                      Name on Card
                    </label>
                    <input
                      type="text"
                      id="cardName"
                      name="cardName"
                      className="form-control"
                      style={{ color: 'black', fontWeight: 'bold' }}
                      onChange={handleChange}
                      value={formData.cardName}
                      required
                      placeholder="Enter name on card"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="cardNum" className="form-label fw-bold mt-3" style={{ color: 'white', marginRight: 450 }}>
                      Card Number
                    </label>
                    <input
                      type="text"
                      id="cardNum"
                      name="cardNum"
                      className="form-control"
                      onChange={handleChange}
                      value={formData.cardNum}
                      required
                      maxLength={16}
                      style={{ color: 'black', fontWeight: 'bold' }}
                      placeholder="Enter card number"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="expireDate" className="form-label fw-bold mt-3" style={{ color: 'white', marginRight: 470 }}>
                      Expiry Date
                    </label>
                    <div className="d-flex gap-2">
                      <select
                        className="form-select"
                        name="expireMM"
                        id="expireMM"
                        onChange={handleChange}
                        value={formData.expireMM}
                        required
                        style={{ color: 'black', fontWeight: 'bold' }}
                      >
                        <option value="" style={{ color: 'black', fontWeight: 'bold' }}>Month</option>
                        {['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'].map((month) => (
                          <option key={month} value={month} style={{ color: 'black', fontWeight: 'bold' }}>
                            {month}
                          </option>
                        ))}
                      </select>
                      <select
                        className="form-select"
                        name="expireYY"
                        id="expireYY"
                        onChange={handleChange}
                        value={formData.expireYY}
                        required
                        style={{ color: 'black', fontWeight: 'bold' }}
                      >
                        <option value="" style={{ color: 'black', fontWeight: 'bold' }}>Year</option>
                        {['25', '26', '27', '28', '29'].map((year) => (
                          <option key={year} value={year} style={{ color: 'black', fontWeight: 'bold' }}>
                            20{year}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="cvc" className="form-label fw-bold" style={{ color: 'white', marginRight: 520 }}>
                      CVC
                    </label>
                    <input
                      type="text"
                      id="cvc"
                      name="cvc"
                      onChange={handleChange}
                      value={formData.cvc}
                      required
                      maxLength={3}
                      className="form-control"
                      style={{ color: 'black', fontWeight: 'bold' }}
                      placeholder="Enter CVC"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="payment" className="form-label fw-bold mt-3" style={{ color: 'white', marginRight: 480 }}>
                      Payment
                    </label>
                    <input
                      type="text"
                      id="payment"
                      name="payment"
                      value={formData.payment}
                      readOnly
                      className="form-control"
                      style={{ color: 'black', fontWeight: 'bold' }}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="purpose" className="form-label fw-bold mt-3" style={{ color: 'white', marginRight: 480 }}>
                      Purpose
                    </label>
                    {role === 'seller' ? (
                      <select
                        className="form-select"
                        onChange={handleChange}
                        value={formData.purpose}
                        required
                        name="purpose"
                        style={{ color: 'black', fontWeight: 'bold' }}
                      >
                        <option value="featured" style={{ color: 'black', fontWeight: 'bold' }}>Featured</option>
                        <option value="commission" style={{ color: 'black', fontWeight: 'bold' }}>Commission</option>
                        <option value="transaction" style={{ color: 'black', fontWeight: 'bold' }}>Transaction</option>
                      </select>
                    ) : (
                      <input
                        className="form-control"
                        value={formData.purpose}
                        readOnly
                        name="purpose"
                        style={{ color: 'black', fontWeight: 'bold' }}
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

export default PayByBank;