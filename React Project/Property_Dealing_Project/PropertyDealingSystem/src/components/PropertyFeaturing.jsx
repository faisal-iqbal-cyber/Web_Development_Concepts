import React, { useEffect, useState } from 'react';
import backImg from './pictures/house.jpg';
import { useLocation, useNavigate } from 'react-router-dom';

function PropertyFeaturing() {
  const location = useLocation();
  const navigate = useNavigate();

  const [method, setMethod] = useState('bank');
  const [role, setRole] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const [sellerId, setSellerId] = useState('');
  const [featureRate, setFeatureRate] = useState('');
  const [featurePurpose, setFeaturePurpose] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const { role, sellerId, propertyId } = location.state || {};
    console.log('PropertyFeaturing received:', { role, sellerId, propertyId }); 
    if (role && sellerId && propertyId) {
      setRole(role);
      setSellerId(sellerId);
      setPropertyId(propertyId);
    } else {
      setErrorMessage('Missing property details. Please go back and try again.');
    }
  }, [location.state]);

  const isValid = () =>
    propertyId &&
    sellerId &&
    featurePurpose.trim() !== '' &&
    featureRate.trim() !== '' &&
    !isNaN(featureRate) &&
    Number(featureRate) > 0;

  const handleFeatureRateChange = (e) => {
    const value = e.target.value;
 
    if (/^\d*$/.test(value)) { 
      setFeatureRate(value);
      if (value && isNaN(value)) {
        setErrorMessage('Feature rate must be a number.');
      } else {
        setErrorMessage('');
      }
    } else {
      setErrorMessage('Only numbers are allowed for feature rate.');
    }
  };

  const handleSubmit = () => {
    if (!isValid()) {
      setErrorMessage('Please fill all fields with valid values.');
      return;
    }

    const data = {
      propertyId,
      sellerId,
      role,
      featureRate: Number(featureRate),
      featurePurpose,
      paymentMethod: method,
    };

    navigate(method === 'bank' ? '/PayByBank' : '/PayByMobile', { state: data });
  };

  const handleCancel = () => {
    navigate('/FeedbackForm', { state: { sellerId, role } });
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
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: '80px', 
    paddingBottom: '30px',
    color: 'white',
  }}
>

        <div className="container" style={{ minHeight: '100vh', width: '100%', paddingTop:'50px' }}>
          <div className="row justify-content-center align-items-center text-center mx-auto" style={{ minHeight: '100%', width: '55%' }}>
            <div className="col-md-8 my-auto mx-auto" style={{ width: '100%' }}>
              <div
                className="card p-5 shadow-sm rounded-4 text-start"
                style={{
                  maxWidth: '800px',
                  width: '100%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                }}
              >
                <h2 className="mb-4 fw-bold mx-auto" style={{ color: '#ffaf03' }}>
                  Feature Your Property
                </h2>
                {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="mb-3">
                    <label htmlFor="featureRate" className="form-label fw-bold mt-3" style={{ color: 'white', marginLeft: -400 }}>
                      Feature Rate:
                    </label>
                    <input
                      type="text"
                      value={featureRate}
                      maxLength={6}
                      onChange={handleFeatureRateChange}
                      className="form-control"
                      style={{ color: 'black', fontWeight: 'bold' }}
                      placeholder="Enter the rate"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="featurePurpose" className="form-label fw-bold mt-3" style={{ color: 'white', marginLeft: -370 }}>
                      Feature Purpose:
                    </label>
                    <select
                      id="featurePurpose"
                      value={featurePurpose}
                      onChange={(e) => setFeaturePurpose(e.target.value)}
                      className="form-select"
                      style={{ color: 'black', fontWeight: 'bold' }}
                    >
                      <option value="">Select Purpose</option>
                      <option value="sale">For Sale</option>
                      <option value="rent">For Rent</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="paymentMethod" className="form-label fw-bold mt-3" style={{ color: 'white', marginLeft: -370 }}>
                      Payment Method:
                    </label>
                    <select
                      id="paymentMethod"
                      value={method}
                      onChange={(e) => setMethod(e.target.value)}
                      className="form-select"
                      style={{ color: 'black', fontWeight: 'bold' }}
                    >
                      <option value="bank">Bank</option>
                      <option value="mobile">Mobile</option>
                    </select>
                  </div>

                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="btn w-50 mt-3 fw-bolder mt-5"
                      style={{ color: 'black', backgroundColor: '#ffc107' }}
                      disabled={!isValid()}
                    >
                      Submit
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="btn w-50 mt-3 fw-bolder mt-5"
                      style={{ color: 'black', backgroundColor: '#dc3545' }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyFeaturing;