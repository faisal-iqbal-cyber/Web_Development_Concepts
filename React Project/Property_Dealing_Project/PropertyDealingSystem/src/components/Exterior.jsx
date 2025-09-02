import React, { useState } from 'react';
import './Exterior.css';
import { useNavigate, useLocation } from 'react-router-dom';

function Exterior() {
  const navigate = useNavigate();
  const location = useLocation();
  const [imageUrls, setImageUrls] = useState([]);
  const [urlInput, setUrlInput] = useState('');
  const [uploading, setUploading] = useState(false);
 
  const { from, propertyId, role, sellerId } = location.state || {};
  console.log('Exterior State:', { from, propertyId, role, sellerId });


  const handleAddUrl = () => {
    if (urlInput.trim()) {
      setImageUrls((prev) => [...prev, urlInput.trim()]);
      setUrlInput('');
    }
  };

  const handleRemove = (index) => {
    setImageUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    
    if (!propertyId) {
      alert('Missing property ID.');
      return;
    }

    if (imageUrls.length === 0) {
      alert('Please enter at least one image URL.');
      return;
    }
  
    setUploading(true);
    const routeType = location.state?.from === 'renting' ? 'renting-property' : 'selling-property';
  
    try {
      const response = await fetch(`http://localhost:8080/api/${routeType}/add-exterior-images`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId,
          exteriorImageUrls: imageUrls
        }),
      });
  
      const result = await response.json();
  
      if (response.ok) {
        alert('Exterior images submitted successfully.');
        navigate('/Interior', { state: { from: location.state.from, propertyId: location.state.propertyId  , sellerId: location.state.sellerId , role : location.state.role } });
      } else {
        alert(`Submission failed: ${result.message}`);
      }
    } catch (error) {
      alert('Error submitting images.');
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="interior-wrapper">
      <div className="interior-container">
        <img
          src="/assets/Images/logo.png"
          alt="App Logo"
          className="log"
          onError={(e) => (e.target.style.display = 'none')}
        />

        <h2 className="mb-3">Enter Exterior Image URLs</h2>

        <input
          type="text"
          placeholder="Enter image URL"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          className="input-url"
        />
        <button type="button" className="btn btn-choose" onClick={handleAddUrl}>
          Add URL
        </button>

        <p className="text-muted mb-3">
          {imageUrls.length === 0
            ? 'No exterior images added.'
            : `${imageUrls.length} image URL(s) added.`}
        </p>

        {imageUrls.length > 0 && (
          <div className="preview-container">
            {imageUrls.map((url, index) => (
              <div key={index} className="image-preview">
                <img
                  src={url}
                  alt={`preview-${index}`}
                  onError={(e) => (e.target.style.display = 'none')}
                />
                <button type="button" onClick={() => handleRemove(index)}>
                  ✖
                </button>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          className="btn btn-submit"
          onClick={handleSubmit}
          disabled={uploading}
        >
          {uploading ? 'Submitting...' : 'Submit'}
        </button>
      </div>
    </div>
  );
}

export default Exterior;
