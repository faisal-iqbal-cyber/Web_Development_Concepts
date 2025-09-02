import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './SearchResults.css';
import { BiHomeAlt, BiMap, BiStar, BiHeart } from 'react-icons/bi';


const SearchResults = () => {
  const locationObj = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(locationObj.search);

  const unitArea = queryParams.get('unitArea');
  const propertyType = queryParams.get('propertyType');
  const location = queryParams.get('location');

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favoriteProperties, setFavoriteProperties] = useState(new Set());

  useEffect(() => {
    if (!unitArea || !propertyType || !location) {
      navigate('/');
      return;
    }

    const fetchProperties = async () => {
      setLoading(true);
      try {
        const sellingResponse = await fetch(
          `http://localhost:8080/api/selling-property/selling-property?unitArea=${encodeURIComponent(unitArea)}&propertyType=${encodeURIComponent(propertyType)}&location=${encodeURIComponent(location)}`
        );
        const rentingResponse = await fetch(
          `http://localhost:8080/api/renting-property/rent-property?unitArea=${encodeURIComponent(unitArea)}&propertyType=${encodeURIComponent(propertyType)}&location=${encodeURIComponent(location)}`
        );

        if (!sellingResponse.ok || !rentingResponse.ok) {
          throw new Error('Failed to fetch data from server');
        }

        const sellingData = await sellingResponse.json();
        const rentingData = await rentingResponse.json();

        const combined = [
          ...sellingData.map((p) => ({
            ...p,
            price: p.price,
            status: 'For Sale',
            image: p.exteriorImageUrls?.[0] || 'https://via.placeholder.com/400x300?text=No+Image',
          })),
          ...rentingData.map((p) => ({
            ...p,
            rentRate: `${p.minPrice} - ${p.maxPrice}`,
            status: 'For Rent',
            image: p.exteriorImageUrls?.[0] || 'https://via.placeholder.com/400x300?text=No+Image',
          })),
        ];

        setProperties(combined);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [unitArea, propertyType, location, navigate]);

  const handleAddToFavorite = async (property) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please log in to add properties to favorites');
        navigate('/Login');
        return;
      }

      const favoriteData = {
        propertyId: property._id,
        status: property.status,
        unitArea: property.unitArea,
        propertyType: property.propertyType,
        location: `${property.province}, ${property.district}, ${property.city}`,
        price: property.price || property.rentRate,
        image: property.image,
      };

      const response = await fetch('http://localhost:8080/api/favorites', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(favoriteData),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message || 'Failed to add to favorites');
      }

      setFavoriteProperties((prev) => new Set([...prev, property._id]));
      toast.success('Property successfully added to favorites!', {
        position: 'top-right',
        autoClose: 3000,
      });
    } catch (err) {
      console.error('Error adding to favorites:', err);
      toast.error(`Failed to add property to favorites: ${err.message}`, {
        position: 'top-right',
        autoClose: 5000,
      });
    }
  };

  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Available';
  };

  return (
    <div className="search-results-page">
      
      <div className="content-container">
        <h1 className="page-title text-center mb-5">Search Results</h1>
        <div className="container">
          <div className="row">
            {loading ? (
              <div className="loading-spinner">Loading...</div>
            ) : error ? (
              <p className="text-danger text-center w-100">{error}</p>
            ) : properties.length > 0 ? (
              properties.map((property) => (
                <div key={property._id} className="col">
                  <div className="property-card h-100">
                    <div className="card h-100 border-0 shadow-lg">
                    <Link to={`/InteriorDetails/${property._id}`} 
                    style={{ textDecoration: 'none', color: 'inherit' }}
                    state = {{
                      propertyId : property._id,
                      price : property.price ? property.price : property.rentRate,
                      status : property.status,

                    }}>
                        <div className="image-container">
                          <img
                            src={property.image}
                            className="card-img-top"
                            onError={handleImageError}
                            alt="Property"
                          />
                          <span
                            className={`badge ${
                              property.status === 'For Sale' ? 'sale-badge' : 'rent-badge'
                            } position-absolute top-0 end-0 m-2`}
                          >
                            {property.status}
                          </span>
                        </div>
                        <div className="card-body p-4">
                          <h5 className="card-title">
                            {property.price
                              ? `PKR: ${property.price.toLocaleString()}`
                              : `PKR: ${property.rentRate}`}
                          </h5>
                          <p className="card-text">
                            <BiHomeAlt /> {property.unitArea} • {property.propertyType}
                          </p>
                          <p className="card-text">
                            <BiMap /> {property.province}, {property.district}, {property.city}
                          </p>
                          <p className="card-text">
                            <BiStar /> {property.amenities?.join(', ') || 'N/A'}
                          </p>
                        </div>
                      </Link>
                      <div className="card-footer bg-transparent p-4 pt-0">
                        <button
                          className="btn btn-dark w-100"
                          onClick={() => handleAddToFavorite(property)}
                          disabled={favoriteProperties.has(property._id)}
                        >
                          <BiHeart className="me-2" />
                          {favoriteProperties.has(property._id) ? 'Added' : 'Add to Favorites'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-properties">
                <BiHomeAlt size={50} color="#f28c38" />
                <p>No properties found for selected criteria.</p>
                <Link to="/" className="btn btn-dark">Try Different Filters</Link>
              </div>
            )}
          </div>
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

export default SearchResults;