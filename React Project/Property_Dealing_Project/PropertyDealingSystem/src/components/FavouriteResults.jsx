import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './FavouriteResults.css';
import { BiHomeAlt, BiMap, BiStar } from 'react-icons/bi';
import logoImage from './pictures/logo3.png';

const FavouriteResults = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          toast.error('Please log in to view your favorite properties', {
            position: 'top-right',
            autoClose: 3000,
          });
          navigate('/Login');
          return;
        }
    
        console.log('Fetching favorites with token:', token); // Log token
    
        const response = await fetch('http://localhost:8080/api/favorites', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
    
        console.log('Response status:', response.status); // Log status code
    
        // Read response body as text for debugging
        const responseText = await response.text();
        console.log('Raw response:', responseText); // Log raw response
    
        let data;
        try {
          data = JSON.parse(responseText); // Parse the text as JSON
        } catch (err) {
          throw new Error(`Failed to parse JSON: ${responseText.slice(0, 100)}...`); // Log first 100 chars
        }
    
        if (!response.ok) {
          throw new Error(data.message || `HTTP error: ${response.status}`);
        }
    
        setFavorites(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
        toast.error(err.message, {
          position: 'top-right',
          autoClose: 5000,
        });
      }
    };
    fetchFavorites();
  }, [navigate]);

  const handleRemoveFromFavorite = async (propertyId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please log in to remove favorite properties', {
          position: 'top-right',
          autoClose: 3000,
        });
        navigate('/Login');
        return;
      }

      const response = await fetch(`http://localhost:8080/api/favorites/${propertyId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to remove from favorites');
      }

      setFavorites(favorites.filter((fav) => fav.propertyId !== propertyId));
      toast.success('Property removed from favorites!', {
        position: 'top-right',
        autoClose: 3000,
      });
    } catch (err) {
      toast.error(`Failed to remove property: ${err.message}`, {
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
        <h1 className="page-title text-center mb-5">Your Favorite Properties</h1>
        <div className="container">
          <div className="row">
            {loading ? (
              <div className="loading-spinner">Loading...</div>
            ) : error ? (
              <p className="text-danger text-center w-100">{error}</p>
            ) : favorites.length > 0 ? (
              favorites.map((favorite) => (
                <div key={favorite._id} className="col">
                  <div className="property-card h-100">
                    <div className="card h-100 border-0 shadow-lg">
                      <Link
                        to={`/InteriorDetails/${favorite.propertyId}`}
                        style={{ textDecoration: 'none', color: 'inherit' }}
                      >
                        <div className="image-container">
                          <img
                            src={favorite.image}
                            className="card-img-top"
                            alt="Favorite Property"
                            onError={handleImageError}
                          />
                          <span
                            className={`badge ${
                              favorite.status === 'For Sale' ? 'sale-badge' : 'rent-badge'
                            } position-absolute top-0 end-0 m-2`}
                          >
                            {favorite.status}
                          </span>
                        </div>
                        <div className="card-body p-4">
                          <h5 className="card-title mb-3">PKR: {favorite.price}</h5>
                          <div className="property-details">
                            <p className="card-text mb-2">
                              <BiHomeAlt className="me-2" /> {favorite.unitArea} • {favorite.propertyType}
                            </p>
                            <p className="card-text mb-2">
                              <BiMap className="me-2" /> {favorite.location}
                            </p>
                            <p className="card-text">
                              <BiStar className="me-2" /> {favorite.amenities || 'N/A'}
                            </p>
                          </div>
                        </div>
                      </Link>
                      <div className="card-footer bg-transparent border-0 p-4 pt-0">
                        <button
                          className="btn btn-danger w-100"
                          onClick={() => handleRemoveFromFavorite(favorite.propertyId)}
                        >
                          Remove from Favorites
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-properties">
                <BiHomeAlt size={50} color="#f28c38" />
                <p>You haven't added any favorite properties yet.</p>
                <Link to="/" className="btn btn-dark">Search Properties</Link>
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

export default FavouriteResults;