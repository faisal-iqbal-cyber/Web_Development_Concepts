import React, { useEffect, useState } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import './InteriorDetails.css';
import { FaBed, FaBath, FaCar, FaLayerGroup, FaHome } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Faisal from '../assets/faisal.jfif';

const InteriorDetails = () => {
  const { propertyId } = useParams();
  console.log('PropertyId' , propertyId)
  const location = useLocation();
  const { price }= location.state || {}
  console.log('Price' , price) 
  const status = location.state?.status || 'For Sale';
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('Received propertyId:', propertyId);
    console.log('Received status:', status);

    const fetchPropertyDetails = async () => {
      setLoading(true);
      try {
        const endpoint =
          status === 'For Sale'
            ? `http://localhost:8080/api/selling-property/${propertyId}`
            : `http://localhost:8080/api/renting-property/${propertyId}`;
        console.log(`Fetching property details from: ${endpoint}`);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        const response = await fetch(endpoint, {
          headers: {
            'Content-Type': 'application/json',
          
            // 'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
          signal: controller.signal,
        });
        clearTimeout(timeoutId);

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Fetched property data:', data);
        setProperty({
          ...data,
          status,
          image: data.exteriorImageUrls?.[0] || data.image || 'https://via.placeholder.com/400x300?text=No+Image',
          interiorImages: data.interiorImageUrls?.length > 0
            ? data.interiorImageUrls
            : ['https://via.placeholder.com/400x300?text=Interior+1'],
          bedrooms: data.beds || 'N/A',
          bathrooms: data.washrooms || 'N/A',
          carport: data.carPort || 'No',
          floors: data.stories || 'N/A',
          price: data.price || (data.minPrice && data.maxPrice ? `${data.minPrice} - ${data.maxPrice}` : 'N/A'),
        });
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.name === 'AbortError' ? 'Request timed out' : err.message);
        toast.error(`Error fetching property details: ${err.name === 'AbortError' ? 'Request timed out' : err.message}`, {
          position: 'top-right',
          autoClose: 5000,
        });
      } finally {
        setLoading(false);
      }
    };

    if (propertyId) {
      fetchPropertyDetails();
    } else {
      setError('No property ID provided');
      setLoading(false);
      toast.error('No property ID provided', {
        position: 'top-right',
        autoClose: 5000,
      });
    }
  }, [propertyId, status]);

  if (loading) {
    return <div className="loading-spinner">Loading property details...</div>;
  }

  if (error || !property) {
    return (
      <div className="text-danger text-center mt-5">
        <p>{error || 'No property details available.'}</p>
        <Link to="/" className="btn btn-dark mt-3">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="bodyi">
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          window.history.back();
        }}
        className="go-back"
        aria-label="Go back to previous page"
      >
        ↩ Go Back
      </a>
      <div className="maino">
        <div className="container">
          <div className="details-section">
            <h1>
              <FaHome className="icon-home" aria-hidden="true" />
              Let's Tour Our Beautiful Home
            </h1>
            <p>
              Discover your dream home where elegance meets functionality. Enjoy modern living with premium amenities.
            </p>

            <div className="info-grid">
              <div className="info-box">
                <FaBed className="icon" aria-hidden="true" />
                <span>{property.bedrooms} Bedrooms</span>
              </div>
              <div className="info-box">
                <FaBath className="icon" aria-hidden="true" />
                <span>{property.bathrooms} Bathrooms</span>
              </div>
              <div className="info-box">
                <FaCar className="icon" aria-hidden="true" />
                <span>{property.carport === 'Yes' ? '1 Carport' : 'No Carport'}</span>
              </div>
              <div className="info-box">
                <FaLayerGroup className="icon" aria-hidden="true" />
                <span>{property.floors} Floors</span>
              </div>
            </div>

            <div className="agent-section">
              <img
                src={Faisal}
                alt="Faisal Iqbal, Managing Director"
                className="agent-image"
                onError={(e) => (e.target.src = 'https://via.placeholder.com/60?text=Agent')}
              />
              <div className="agent-info">
                <h3>Faisal Iqbal</h3>
                <h5>Managing Director</h5>
              </div>
              <Link
                to="/Signup"
                state={{ role: 'buyer' , price , propertyId }}
                className={`buy-now ${property.status === 'For Sale' ? 'sale' : 'rent'}`}
                aria-label={property.status === 'For Sale' ? 'Buy this property' : 'Rent this property'}
              >
                {property.status === 'For Sale' ? 'Buy Now ↗' : 'Rent Now ↗'}
              </Link>
            </div>
          </div>

          <div className="image-section">
            <img
              src={property.image}
              alt="Exterior view of the property"
              onError={(e) => (e.target.src = 'https://via.placeholder.com/400x300?text=No+Image')}
            />
          </div>
        </div>

        <h2 className="interior-heading">
          <FaHome className="icon-home" aria-hidden="true" />
          Interior Gallery
        </h2>
        <div className="images-container">
          {property.interiorImages.map((image, index) => (
            <div key={index} className="image-card">
              <img
                src={image}
                alt={`Interior view ${index + 1} of the property`}
                onError={(e) => (e.target.src = 'https://via.placeholder.com/400x300?text=Interior+Image')}
              />
            </div>
          ))}
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </div>
  );
};

export default InteriorDetails;