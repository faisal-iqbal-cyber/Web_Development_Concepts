import React, { useState } from 'react';
import { Link, useNavigate , useLocation } from 'react-router-dom';
import axios from 'axios';
import backImg from './pictures/house.jpg';
import logoImage from './pictures/t3.png';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPass, setShowPass] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const {role , price , propertyId} = location.state || {}
  console.log('Received role' , role , 'price' , price ,'PropertyId' , propertyId )

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      setErrorMessage('Please fill all fields.');
      return;
    }

    try {
      console.log('Sending login data:', { email, password });
      const response = await axios.post('http://localhost:8080/api/login', {
        email,
        password
      });

      if (response.status === 200) {
        const { token} = response.data;
        localStorage.setItem('token', token);
        console.log('Login successful, token:', token, 'role:', role);
       if(role === 'seller'){
        navigate('/SellerDetails' , {state : {role}});
       }else if (role === 'buyer'){
        navigate('./BuyerDetails' , {state : {role , price , propertyId}})
       }else{
        setErrorMessage('Inavlid role received.')
       }
      }
    } catch (error) {
      console.error('Frontend login error:', error.response?.data, error.message);
      setErrorMessage(error.response?.data?.error || error.message || 'Login failed');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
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
      alignItems: 'start', 
      justifyContent: 'center',
    }}
  >

        <div
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.55)',
            position: 'relative', 
            minHeight: '100vh', 
            width: '100%',
            display: 'flex',
            
            justifyContent: 'center',
            alignItems: 'center',
            color: 'white'
          }}
        >
          <div className="container" style={{ width: '100%', paddingTop:'100px' }}>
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
                    Login
                  </h2>
                  <form onSubmit={handleSubmit}>
                    <div className="mb-2">
                      <label htmlFor="email" className="form-label fw-bold mt-2" style={{ color: 'white' }}>
                        Email:
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-control"
                        style={{ color: 'black', fontWeight: 'bold' }}
                        placeholder="Enter your Email"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="mb-2 position-relative">
                      <label htmlFor="password" className="form-label fw-bold mt-2" style={{ color: 'white' }}>
                        Password:
                      </label>
                      <input
                        type={showPass ? 'text' : 'password'}
                        id="password"
                        name="password"
                        maxLength={8}
                        className="form-control pe-5"
                        style={{ color: 'black', fontWeight: 'bold' }}
                        placeholder="Enter your Password"
                        value={formData.password}
                        onChange={handleChange}
                      />
                      {/* <i
                        className={`fas ${showPass ? 'fa-eye-slash' : 'fa-eye'} position-absolute top-50 end-0 translate-middle-y me-3 text-dark`}
                        onClick={() => setShowPass(!showPass)}
                        style={{ cursor: 'pointer', marginTop: '24px' }}
                      ></i> */}
                    </div>
                    
                    <br />
                    <button
                      type="submit"
                      className="btn w-100 mt-2 fw-bolder"
                      style={{ textDecoration: 'none', color: 'black', backgroundColor: '#ffc107' }}
                    >
                      Login
                    </button>
                    <br/>
                    <br/>
                    {errorMessage && <p className="text-danger mt-2">{errorMessage}</p>}
                   
                    

                    <div className="text-white" style={{ fontSize: '20px', marginTop: 20, marginLeft: 100 }}>
                      Don't have an account?{' '}
                      <Link to="/signup" state = {{role , price , propertyId }} style={{ color: '#4889cf' }}>
                        Sign Up
                      </Link>
                    </div>
                    <div className="text-white" style={{ fontSize: '20px', marginTop: 10, marginLeft: 90 }}>
                      Forgot your password?{' '}
                      <Link to="/UpdatePassword" style={{ color: '#4889cf' }}>
                        Reset Password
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
}

export default Login;