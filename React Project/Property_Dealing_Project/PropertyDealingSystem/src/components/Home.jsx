import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import bannerImage from './pictures/house.jpg';

const Home = () => {
  const [unitArea, setUnitArea] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [location, setLocation] = useState('');

  const isSearchDisabled = !unitArea || !propertyType || !location;

  return (
    <div className="home-container">

      <section
        className="banner"
        style={{ backgroundImage: `url(${bannerImage})` }}
      >
       
        <div className="banner-overlay"></div>
        <div className="banner-content">
          <h1>
            <span className="highlight">ENJOY</span> THE <span className="highlight">FINEST</span> HOMES
          </h1>
          <p>
            DISCOVER LUXURY PROPERTIES THAT REDEFINE ELEGANCE AND COMFORT. YOUR DREAM HOME AWAITS.
          </p>

          <div className="search-bar">
            <select value={unitArea} onChange={(e) => setUnitArea(e.target.value)}>
              <option value="" disabled>Select Unit Area</option>
              <option value="5 Marla">5 Marla</option>
              <option value="10 Marla">10 Marla</option>
              <option value="1 Kanal">1 Kanal</option>
              <option value="10 Kanal">10 Kanal</option>
            </select>

            <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
              <option value="" disabled>Select Type</option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Industrial">Industrial</option>
            </select>

            <select value={location} onChange={(e) => setLocation(e.target.value)}>
              <option value="" disabled>Select Location</option>
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
              <option value="Gujranwala">Gujranwala</option>
              <option value="Faisalabad">Faisalabad</option>
              <option value="Multan">Multan</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Okara">Okara</option>
              <option value="Rawalpindi">Rawalpindi</option>
              <option value="Gujrat">Gujrat</option>
              <option value="Sialkot">Sialkot</option>
              <option value="Bahawalpur">Bahawalpur</option>
            </select>
          </div>

          <Link
            to={`/SearchResults?unitArea=${encodeURIComponent(unitArea)}&propertyType=${encodeURIComponent(propertyType)}&location=${encodeURIComponent(location)}`}
            style={{ textDecoration: 'none' }}
            onClick={(e) => {
              if (isSearchDisabled) e.preventDefault();
            }}
          >
            <button className="search-btn" disabled={isSearchDisabled}>
              <i className="bi bi-search"></i> Search Properties
            </button>
          </Link>
        </div>

        <div className="stats-overlay">
          <div className="stats-item">
            <h3>500+</h3>
            <p>Properties Listed</p>
          </div>
          <div className="stats-item">
            <h3>1000+</h3>
            <p>Happy Clients</p>
          </div>
          <div className="stats-item">
            <h3>50+</h3>
            <p>Expert Agents</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
