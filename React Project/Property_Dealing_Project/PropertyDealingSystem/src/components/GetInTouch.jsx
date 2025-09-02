import React, { useState } from 'react';
import axios from 'axios';
import {Link ,  useNavigate } from 'react-router-dom'; 
import './GetInTouch.css';
import logoImage from './pictures/t3.png';


function GetInTouch() {
  const [formData, setFormData] = useState({
    fullname: '',
    phone: '',
    email: '',
    enquiry: '',
    message: '',
  });
  const [responseMessage, setResponseMessage] = useState('');
  const navigate = useNavigate(); 

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

  
    if (!formData.fullname || !formData.phone || !formData.email || !formData.enquiry || !formData.message) {
      setResponseMessage('Please fill all required fields.');
      return;
    }

    try {
     
      const token = localStorage.getItem('token');
      console.log(token)
      const config = token
        ? { headers: { Authorization: `Bearer ${token}` } }
        : {};

      const response = await axios.post('http://localhost:8080/api/GetInTouch', formData, config);

      if (response.status === 201) {
        setResponseMessage(response.data.message || 'Form submitted successfully.');
        setFormData({
          fullname: '',
          phone: '',
          email: '',
          enquiry: '',
          message: '',
        });
        alert('Form submitted successfully.');
        navigate('/'); 
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setResponseMessage(error.response?.data?.message || 'Something went wrong. Try again later.');
    }
  };

  return (
    <div className="get-in-touch-page">
      <div className="get-in-touch-container">
        <div className="form-section">
          <form onSubmit={handleSubmit}>
            <h2>Contact Us</h2>

            <div className="form-group">
              <label htmlFor="fullname">
                Full name<span>*</span>
              </label>
              <input
                type="text"
                id="fullname"
                name="fullname"
                value={formData.fullname}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">
                Phone number<span>*</span>
              </label>
              <input
                type="text"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">
                Email<span>*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="enquiry">
                What is your enquiry about?<span>*</span>
              </label>
              <select
                id="enquiry"
                name="enquiry"
                value={formData.enquiry}
                onChange={handleChange}
                required
              >
                <option value="">Select one</option>
                <option value="buy">Buying</option>
                <option value="sell">Selling</option>
                <option value="rent">Renting</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">
                Additional information<span>*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message"
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-button">
              Send Message
            </button>
            {responseMessage && <p className="response-message">{responseMessage}</p>}
          </form>
        </div>

        <div className="info-section">
          <h2>Get in touch to schedule a visit</h2>
          <p>
            Kindly fill this form with your details about your inquiries and we
            would respond to your inquiry shortly.
          </p>
          <ul>
            <li>
              <strong>Email:</strong>{' '}
              <a href="mailto:abcDevloper@gmail.com">abcDevloper@gmail.com</a>
            </li>
            <li>
              <strong>Phone:</strong>{' '}
              <a href="tel:+2349051218127">+234 905 121 8127</a>
            </li>
            <li>
              <strong>Office:</strong>{' '}
              <address>11, Odo-Olowu, Ijeshatedo B/Stop, Surulere</address>
            </li>
            <li>
              <strong>Hours:</strong> <p>Mon - Sat: 10am - 4pm</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default GetInTouch;