import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import backImg from './pictures/house.jpg';
import logoImage from './pictures/t3.png';
import './FeedbackForm.css';

const FeedbackForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { sellerId, role  , buyerId} = location.state || {};

  const [userExperience, setUserExperience] = useState(0);
  const [paymentExperience, setPaymentExperience] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [errors, setErrors] = useState({});
  const [popStates, setPopStates] = useState({ ux: null, px: null });
  const MAX_WORDS = 120;

  console.log('FeedbackForm received:', { sellerId, role  , buyerId});

  useEffect(() => {
   if(!role || (role === 'buyer' && !buyerId) || (role === 'seller' && !sellerId)){
    console.error('Invalid props: role or required ID missing.')
    navigate('/');
   }
  }, [sellerId, role,buyerId , navigate]);

  const handleStarClick = (index, categoryKey) => {
    if (categoryKey === 'ux') setUserExperience(index);
    else setPaymentExperience(index);
    setPopStates((prev) => ({
      ...prev,
      [categoryKey]: `${index}-${Date.now()}`,
    }));
  };

  const renderStars = (rating, key) => {
    return Array.from({ length: 5 }, (_, i) => {
      const index = i + 1;
      const isActive = index <= rating;
      const isPopped = popStates[key]?.startsWith(`${index}-`);
      return (
        <span
          key={`${key}-${index}`}
          className={`star ${isActive ? 'active' : 'inactive'} ${isPopped ? 'pop' : ''}`}
          onClick={() => handleStarClick(index, key)}
        >
          ★
        </span>
      );
    });
  };

  const handleFeedbackChange = (e) => {
    const text = e.target.value;
    const words = text.trim().split(/\s+/).filter(Boolean);
    setWordCount(words.length);
    if (words.length <= MAX_WORDS) {
      setFeedback(text);
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!userExperience) newErrors.userExperience = 'User experience rating is required.';
    if (!paymentExperience) newErrors.paymentExperience = 'Payment experience rating is required.';
    if (!feedback.trim()) newErrors.feedback = 'Feedback is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    const feedbackData = {
      userExpRating: userExperience,
      paymentRating: paymentExperience,
      feedback,
      role,   
      ...FeedbackForm(role === 'seller' ? {sellerId} : {buyerId})  
    };
    console.log('Feedback Payload:' , feedbackData)

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('You must be logged in to submit feedback.');
        navigate('/Login');
        return;
      }

      const res = await axios.post(
        'http://localhost:8080/api/feedback',
        feedbackData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(res.data.message || 'Feedback submitted successfully!');
      setUserExperience(0);
      setPaymentExperience(0);
      setFeedback('');
      setWordCount(0);
      setErrors({});
      setPopStates({ ux: null, px: null });
      navigate('/');
    } catch (err) {
      console.error('Error submitting feedback:', err.response?.data || err.message);
      const msg = err.response?.data?.message || 'Server error while submitting feedback.';
      alert(msg);
    }
  };

  const handleCancel = () => {
    setUserExperience(0);
    setPaymentExperience(0);
    setFeedback('');
    setWordCount(0);
    setErrors({});
    setPopStates({ ux: null, px: null });
    navigate('/');
  };

  return (
    <div>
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
            position: 'relative',
           marginTop: '80px',
            width: '100%',
            display: 'flex',
            padding: '2rem',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'white',
            
          }}
        >
          <div className="container" style={{ width: '100%' }}>
            <div
              className="row justify-content-center align-items-center text-center mx-auto"
              style={{ width: '70%', color: 'white' }}
            >
              <div className="col-md-8 my-auto mx-auto" style={{ width: '100%', color: 'white' }}>
                <div
                  className="card p-4 shadow-sm rounded-4 text-start"
                  style={{
                    maxWidth: '800px',
                    width: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    marginTop: 30,
                  }}
                >
                  <h2 className="mb-3 fw-bold mx-auto text-center" style={{ color: '#ffaf03' }}>
                    Feedback Form
                  </h2>
                  <div className="form-section">
                    <p className="section-title">Session Feedback</p>
                    <p className="instruction">Please rate your experience below!</p>
                    <div className="rating">{renderStars(userExperience, 'ux')}</div>
                    <label className="form-label fw-bold mt-2" style={{ color: 'white' }}>
                      User Experience
                    </label>
                    {errors.userExperience && <p className="text-danger mt-2">{errors.userExperience}</p>}

                    <div className="rating">{renderStars(paymentExperience, 'px')}</div>
                    <label className="form-label fw-bold mt-2" style={{ color: 'white' }}>
                      Payment Experience
                    </label>
                    {errors.paymentExperience && <p className="text-danger mt-2">{errors.paymentExperience}</p>}
                  </div>
                  <div className="form-section">
                    <label className="form-label fw-bold mt-2" style={{ color: 'white' }}>
                      Additional Feedback
                    </label>
                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Your feedback"
                      value={feedback}
                      onChange={handleFeedbackChange}
                      style={{ color: 'black', fontWeight: 'bold' }}
                    ></textarea>
                    <p className={`word-count ${wordCount > MAX_WORDS ? 'text-danger' : ''}`}>
                      {wordCount}/{MAX_WORDS} words
                    </p>
                    {errors.feedback && <p className="text-danger mt-2">{errors.feedback}</p>}
                  </div>
                  <div className="buttons">
                    <button
                      className="btn w-100 mt-2 fw-bolder"
                      style={{ color: 'black', backgroundColor: '#ffc107' }}
                      onClick={handleSubmit}
                    >
                      Send Feedback
                    </button>
                    <button
                      className="btn w-100 mt-2 fw-bolder"
                      style={{ color: 'black', backgroundColor: '#6c757d' }}
                      onClick={handleCancel}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackForm;