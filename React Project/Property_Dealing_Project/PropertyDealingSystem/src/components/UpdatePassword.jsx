import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ChangeStyle.css';
import pic from './pictures/house4.png';
import logoImage from './pictures/logo3.png';
import './SearchResults.css';

const UpdatePassword = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    cpassword: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const togglePasswordVisibility = (id, iconId) => {
    const passwordField = document.getElementById(id);
    const icon = document.getElementById(iconId);
    if (passwordField.type === 'password') {
      passwordField.type = 'text';
      icon.classList.remove('fa-eye');
      icon.classList.add('fa-eye-slash');
    } else {
      passwordField.type = 'password';
      icon.classList.remove('fa-eye-slash');
      icon.classList.add('fa-eye');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password, cpassword } = formData;

    if (!email || !password || !cpassword) {
      setError('Please fill all fields.');
      return;
    }

    if (password.length !== 8 || cpassword.length !== 8) {
      setError('Password should be of length 8.');
      return;
    }

    if (password !== cpassword) {
      setError('Password and confirm password do not match.');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('You must be logged in to update password.');
        navigate('/Login');
        return;
      }

      console.log('Sending request with:', { email, password, token });
      const response = await axios.post(
        'http://localhost:8080/api/update-password',
        { email, password },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log('Backend response:', response.data);
      setError('');
      alert('Password updated successfully!');
      navigate('/Login');
    } catch (err) {
      console.error('Update password error:', {
        message: err.message,
        response: err.response?.data,
        status: err.response?.status,
        headers: err.response?.headers
      });
      setError(err.response?.data?.error || 'Failed to update password.');
    }
  };

  return (
    <div>
      <div className="background-image"></div>
      <div
        style={{
          backgroundImage: `url(${pic})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          minHeight: '100vh',
          padding: '2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.55)',
            position: 'relative',
            minHeight: 'calc(100vh - 80px)',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'white'
          }}
        >
          <div className="container" style={{ width: '100%' }}>
            <div
              className="row justify-content-center align-items-center text-center mx-auto"
              style={{ width: '50%', color: 'white' }}
            >
              <div className="col-md-8 my-auto mx-auto" style={{ width: '100%', color: 'white' }}>
                <div
                  className="card p-3 shadow-sm rounded-4 text-start"
                  style={{
                    maxWidth: '600px',
                    width: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    color: 'white'
                  }}
                >
                  <h2 className="mb-3 fw-bold mx-auto" style={{ color: '#ffaf03' }}>
                    Update Password
                  </h2>
                  <form onSubmit={handleSubmit}>
                    <div className="mb-2">
                      <label htmlFor="email" className="form-label fw-bold mt-2" style={{ color: 'white' }}>
                        Email:
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your registered Email"
                        maxLength="25"
                        required
                        className="form-control"
                        style={{ color: 'black', fontWeight: 'bold' }}
                      />
                    </div>
                    <div className="mb-2 position-relative">
                      <label htmlFor="pass" className="form-label fw-bold mt-2" style={{ color: 'white' , marginBottom : -5 }}>
                        New Password:
                      </label>
                      <input
                        type={formData.password && document.getElementById('pass')?.type === 'text' ? 'text' : 'password'}
                        name="password"
                        id="pass"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Enter new 8-digit password"
                        maxLength="8"
                        required
                        className="form-control pe-5"
                        style={{ color: 'black', fontWeight: 'bold' }}
                      />
                      {/* <i
                        className={`fas ${document.getElementById('pass')?.type === 'text' ? 'fa-eye-slash' : 'fa-eye'} position-absolute top-50 end-0 translate-middle-y me-3 text-dark`}
                        id="togglePass"
                        onClick={() => togglePasswordVisibility('pass', 'togglePass')}
                        style={{ cursor: 'pointer', marginTop: '24px' }}
                      ></i> */}
                    </div>
                    <div className="mb-2 position-relative">
                      <label htmlFor="cpass" className="form-label fw-bold mt-2" style={{ color: 'white' , marginBottom : -5 }}>
                        Confirm new Password:
                      </label>
                      <input
                        type={formData.cpassword && document.getElementById('cpass')?.type === 'text' ? 'text' : 'password'}
                        name="cpassword"
                        id="cpass"
                        value={formData.cpassword}
                        onChange={handleInputChange}
                        placeholder="Confirm your new password"
                        maxLength="8"
                        required
                        className="form-control pe-5"
                        style={{ color: 'black', fontWeight: 'bold' , marginBottom: 30 }}
                      />
                      {/* <i
                        className={`fas ${document.getElementById('cpass')?.type === 'text' ? 'fa-eye-slash' : 'fa-eye'} position-absolute top-50 end-0 translate-middle-y me-3 text-dark`}
                        id="toggleCPass"
                        onClick={() => togglePasswordVisibility('cpass', 'toggleCPass')}
                        style={{ cursor: 'pointer', marginTop: '24px' }}
                      ></i> */}
                    </div>
                    {error && <p className="text-danger mt-2">{error}</p>}
                    <button
                      type="submit"
                      className="btn w-100 mt-2 fw-bolder"
                      style={{ textDecoration: 'none', color: 'black', backgroundColor: '#ffc107' ,marginTop : '100px' }}
                    >
                      Continue
                    </button>
                    <div className="text-white" style={{ fontSize: '20px', marginTop: 20, marginLeft: 100 }}>
                      Don't have an account?{' '}
                      <Link to="/Signup" style={{ color: '#4889cf' }}>
                        Sign Up
                      </Link>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdatePassword;
