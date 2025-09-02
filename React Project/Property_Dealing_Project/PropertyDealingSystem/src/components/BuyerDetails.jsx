import React, { useState } from 'react';
import backImg from './pictures/LOG.jpg';
import './BuyerDetails.css';
import axios, { formToJSON } from 'axios';
import { useNavigate , useLocation} from 'react-router-dom';

function BuyerDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const {role , price , propertyId} = location.state || {}
  console.log('Role' , role , 'Price' , price , 'PropertyId' , propertyId)  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    cnic: '',
    province: '',
    phoneNumber: '',
    city: '',
    streetNo: '',
    houseNo: '',
    postalCode: '',
  });
  const [errorMessage, setErrorMessage] = useState('');
  const [buyerId , setBuyerId] = useState('')

  const formatCNIC = (value) =>{
    const cleanedValue = value.replace(/\D/g, '');
    let formattedValue = '';
    if(cleanedValue.length >0){
      formattedValue = cleanedValue.slice(0 , 5)
    }
    if(cleanedValue.length > 5){
      formattedValue += '-' +cleanedValue.slice(5 , 12)
    }
    if(cleanedValue.length > 12){
      formattedValue += '-' +cleanedValue.slice(12 , 13)
    }
    return formattedValue;

  }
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
    if(name === 'cnic'){
      setFormData({...formData , [name] : formatCNIC(value)})
      return ;
    }
     if(name === 'phoneNumber'){
      setFormData({...formData , [name] : formatPhoneNumber(value)})
      return;
    }

    if ((name === 'firstName' || name === 'lastName' || name === 'city') && /[^A-Za-z ]/.test(value)) {
      alert('Only alphabets and spaces are allowed for names.');
      return;
    }

    if ((name === 'houseNo' || name === 'streetNo' || name === 'postalCode' || name === 'phoneNumber') && /[^0-9]/.test(value)) {
      alert('Only Numbers are allowed for house number, street number, postal code, and phone number.');
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, cnic, province, phoneNumber, city, streetNo, houseNo, postalCode } = formData;
    
    if (!firstName) {
      setErrorMessage('Please enter first name');
      return;
    }
    if (!lastName) {
      setErrorMessage('Please enter last name');
      return;
    }
    if (!email) {
      setErrorMessage('Please enter email');
      return;
    }
    if (!cnic) {
      setErrorMessage('Please enter CNIC');
      return;
    }
    if (!province) {
      setErrorMessage('Please enter province');
      return;
    }
    if (!phoneNumber) {
      setErrorMessage('Please enter phone number');
      return;
    }
    if (!city) {
      setErrorMessage('Please enter city');
      return;
    }
    if (!streetNo) {
      setErrorMessage('Please enter street number');
      return;
    }
    if (!houseNo) {
      setErrorMessage('Please enter house number');
      return;
    }
    if (!postalCode) {
      setErrorMessage('Please enter postal code');
      return;
    }

    if (!/^\d{5}-\d{7}-\d{1}$/.test(cnic)) {
      setErrorMessage('Enter a valid CNIC (XXXXX-XXXXXXX-X).');
      return;
    }

    // if (!/^\d{11}$/.test(phoneNumber)) {
    //   setErrorMessage('Phone number must be 11 digits.');
    //   return;
    // }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setErrorMessage('You must be logged in to submit buyer details.');
        navigate('/Login' , {state : {role , price , propertyId}});
        return;
      }

      const response = await axios.post(
        'http://localhost:8080/buyer/buyerDetails',
        {
          firstName,
          lastName,
          email,
          cnic,
          province,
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
        const fetchedBuyerId = response.data.buyerId;
        if (!fetchedBuyerId) {
          setErrorMessage('Buyer ID not returned from server.');
          return;
        }
        setBuyerId(fetchedBuyerId);
        localStorage.setItem('buyerId', fetchedBuyerId);

        alert('Buyer registered successfully');
        navigate('/TransactionDetails' , { state: { buyerId: fetchedBuyerId, role , price  , propertyId} });
      }
    } catch (error) {
      console.error('Error during registration:', error);
      setErrorMessage(error.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div
      className="buyer-background"
      style={{
        backgroundImage: `url(${backImg})`,
      }}
    >
      <div className="buyer-overlay"></div>

      <div className="container" style={{ zIndex: 2}}>
        <div className="row justify-content-center text-start">
          <div className="col-md-8">
            <div className="buyer-form-wrapper mt-5 ">
              <h2 className="text-center">Buyer's Details</h2>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-6">
                    <label className="form-label">First name:</label>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="Enter First Name"
                      className="form-control"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-6">
                    <label className="form-label">Last name:</label>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Enter Last Name"
                      className="form-control"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-6">
                    <label className="form-label">Email:</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter Email"
                      className="form-control"
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-6">
                    <label className="form-label">CNIC Number:</label>
                    <input
                      type="text"
                      name="cnic"
                      placeholder="XXXXX-XXXXXXX-X"
                      className="form-control"
                      required
                      maxLength={15}
                      value={formData.cnic}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-6">
                    <label className="form-label">Phone Number:</label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      placeholder="Enter Phone Number"
                      className="form-control"
                      required
                      maxLength={12}
                      value={formData.phoneNumber}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-6">
                    <label className="form-label">Province:</label>
                    <select
                      name="province"
                      className="form-select"
                      required
                      value={formData.province}
                      onChange={handleChange}
                    >
                      <option value="">Select</option>
                      <option value="Punjab">Punjab</option>
                      <option value="Sindh">Sindh</option>
                      <option value="Balochistan">Balochistan</option>
                      <option value="KhyberPakhtunhwa">KhyberPakhtunhwa</option>
                    </select>
                  </div>

                  <div className="col-6">
                    <label className="form-label">City:</label>
                    <select
                      name="city"
                      className="form-select"
                      required
                      value={formData.city}
                      onChange={handleChange}
                    >
                      <option value="">Select</option>
                      <option value="Lahore">Lahore</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Gujranwala">Gujranwala</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Bahawalpur">Bahawalpur</option>
                      <option value="Multan">Multan</option>
                      <option value="Okara">Okara</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Quetta">Quetta</option>
                      <option value="Sialkot">Sialkot</option>
                      <option value="Gujrat">Gujrat</option>
                      <option value="Sahiwal">Sahiwal</option>
                      <option value="Jehlum">Jehlum</option>
                      <option value="Sargodha">Sargodha</option>
                      <option value="Kasur">Kasur</option>
                      <option value="Rahim Yar Khan">Rahim Yar Khan</option>
                      <option value="Bahawalnagar">Bahawalnagar</option>
                    </select>
                  </div>

                  <div className="col-6">
                    <label className="form-label">Street No.</label>
                    <input
                      type="text"
                      name="streetNo"
                      placeholder="Enter Street Number"
                      className="form-control"
                      required
                      value={formData.streetNo}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-6">
                    <label className="form-label">House No.</label>
                    <input
                      type="text"
                      name="houseNo"
                      placeholder="Enter House Number"
                      className="form-control"
                      required
                      value={formData.houseNo}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-6">
                    <label className="form-label">Postal Code:</label>
                    <input
                      type="text"
                      name="postalCode"
                      placeholder="Enter Postal Code"
                      className="form-control"
                      required
                      maxLength={5}
                      value={formData.postalCode}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn w-100 mt-3 fw-bolder"
                  style={{ color: 'black', backgroundColor: '#ffc107' }}
                >
                  Next
                </button>
                {errorMessage && <p className="text-danger mt-2">{errorMessage}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BuyerDetails;