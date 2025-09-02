import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import t from './pictures/t.png';
import t3 from './pictures/t3.png';
import axios from 'axios';

const Signup = () => {
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    email: '',
    password: '',
    cpassword: ''
  });

  const [showPass, setShowPass] = useState(false);
  const [showCPass, setShowCPass] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const {role  , price , propertyId}= location.state || {}
  console.log(role, price , propertyId)

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { fname, lname, email, password, cpassword } = formData;

    if (!fname || !lname || !email || !password || !cpassword) {
      setErrorMessage('Please fill all fields.');
      return;
    }

    if (password.length !== 8 || cpassword.length !== 8) {
      setErrorMessage('Password should be 8 characters long.');
      return;
    }

    if (password !== cpassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    try {
      const response = await axios.post('http://localhost:8080/api/signup', {
        fname,
        lname,
        email,
        password,
        role
      });

      if (response.status === 201) {
        navigate('/Login'  , {state: {role , price , propertyId}})
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.error || 'Registration failed');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if ((name === 'fname' || name === 'lname') && /[^A-Za-z ]/.test(value)) {
      alert('Only alphabets and spaces are allowed.');
      return;
    }
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div
      style={{
        backgroundImage: `url(${t})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        width: '100%',
        minHeight: '100vh',
        overflowY: 'auto',
        margin: 0,
        padding: 0
      }}
    >
    
      <div style={{ padding: '20px 30px' }}>
        <img src={t3} alt="logo" style={{ width: '140px', height: 'auto' }} />
      </div>

      <div className="container-fluid d-flex flex-column align-items-center justify-content-center px-3">
        <div className="row w-100 justify-content-center">
      
          <div className="col-lg-4 col-md-6 col-sm-10 bg-dark bg-opacity-75 p-4 rounded shadow text-white mt-3 mb-4">
            <h2 className="text-center mb-4">Sign Up</h2>

            <form onSubmit={handleSubmit}>
              {['fname', 'lname', 'email'].map((field) => (
                <div className="mb-3" key={field}>
                  <label className="form-label text-white">{field === 'fname' ? 'First Name' : field === 'lname' ? 'Last Name' : 'Email'}</label>
                  <input
                    type={field === 'email' ? 'email' : 'text'}
                    className="form-control rounded-pill"
                    name={field}
                    maxLength={field === 'email' ? 25 : 20}
                    placeholder={`Enter your ${field === 'email' ? 'email' : field === 'fname' ? 'first name' : 'last name'}`}
                    value={formData[field]}
                    onChange={handleChange}
                  />
                </div>
              ))}

              <div className="mb-3">
                <label className="form-label text-white">Password</label>
                <input
                  type={showPass ? 'text' : 'password'}
                  className="form-control rounded-pill"
                  name="password"
                  maxLength="8"
                  placeholder="Enter 8-digit password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label text-white">Confirm Password</label>
                <input
                  type={showCPass ? 'text' : 'password'}
                  className="form-control rounded-pill"
                  name="cpassword"
                  maxLength="8"
                  placeholder="Confirm 8-digit password"
                  value={formData.cpassword}
                  onChange={handleChange}
                />
              </div>

              {errorMessage && <p className="text-danger text-center">{errorMessage}</p>}

              <div className="d-flex justify-content-between mt-4">
                <Link to="/">
                  <button type="button" className="btn btn-outline-light rounded-pill px-4 py-2">Back</button>
                </Link>
                <button type="submit" className="btn btn-warning rounded-pill px-4 py-2 text-white">Sign Up</button>
              </div>

              <div className="text-center text-white mt-3">
                Already have an account? <Link to="/login" state = {{role , price , propertyId}} className="text-warning">Login</Link>
              </div>
            </form>
          </div>

  
          <div className="col-lg-6 d-flex flex-column align-items-center justify-content-center text-center text-white">
            <div
              style={{
                background: 'rgba(0, 0, 0, 0.5)',
                padding: '40px',
                borderRadius: '20px',
              }}
            >
              <h1 style={{ fontFamily: 'Lucida Calligraphy', fontSize: '48px', color: '#e0c44f'  }}>Dream House</h1>
              <p style={{ fontFamily: 'Monotype Corsiva', fontSize: '36px' }}>Unlock your dream lifestyle</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
