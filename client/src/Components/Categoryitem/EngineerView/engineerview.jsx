import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import config from '../../../config';
import './engineerview.css';
import Navbar from '../../Navbar/Navbar';
import Footer from '../../Footer/Footer';

const EngineerView = () => {
  const { id } = useParams();
  const [engineer, setEngineer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showContact, setShowContact] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const fetchEngineer = async () => {
      try {
        const response = await axios.get(`${config.apiURL}/civil/get/${id}`);
        setEngineer(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEngineer();
  }, [id]);

  const handleToggleContact = () => {
    setShowContact(!showContact);
  };

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  if (loading) return <div className="engineerview-loading">Loading...</div>;
  if (error) return <div className="engineerview-error">Error: {error}</div>;
  if (!engineer) return <div className="engineerview-not-found">Engineer not found</div>;

  return (
    <>
      <Navbar />
      <div className="engineerview-container">
        <div className="engineerview-card">
          {/* Image Gallery Section */}
          <div className="engineerview-image-preview-container">
            {engineer.previousWorks && engineer.previousWorks.length > 0 ? (
              <>
                <img
                  src={`${config.apiURL}${engineer.previousWorks[0]}`}
                  alt="Engineer Work Preview"
                  className="engineerview-image-preview"
                  onClick={() => handleImageClick(`${config.apiURL}${engineer.previousWorks[0]}`)}
                />
                <div className="engineerview-image-grid">
                  {engineer.previousWorks.map((work, index) => (
                    <img
                      key={index}
                      src={`${config.apiURL}${work}`}
                      alt={`Previous Work ${index + 1}`}
                      className="engineerview-image-item"
                      onClick={() => handleImageClick(`${config.apiURL}${work}`)}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="engineerview-no-images">No work samples available</div>
            )}
          </div>

          {/* Details Section */}
          <div className="engineerview-details-section">
            <h2 className="engineerview-title">{engineer.Name || 'N/A'}</h2>
            
            <div className="engineerview-info">
              <div className="info-row">
                <span className="info-label">Profession:</span>
                <span className="info-value">{engineer.profession || 'N/A'}</span>
              </div>
              
              <div className="info-row">
                <span className="info-label">Experience:</span>
                <span className="info-value">{engineer.experience || 'N/A'} years</span>
              </div>
              
              <div className="info-row">
                <span className="info-label">Location:</span>
                <span className="info-value">{engineer.location || 'N/A'}</span>
              </div>
              
              <div className="info-row">
                <span className="info-label">Specializations:</span>
                <span className="info-value">
                  {engineer.constructionType?.join(', ') || 'N/A'}
                </span>
              </div>
              
              <div className="info-row">
                <span className="info-label">Services:</span>
                <span className="info-value">
                  {engineer.servicesProvided?.join(', ') || 'N/A'}
                </span>
              </div>
              
              <div className="info-row">
                <span className="info-label">Projects Completed:</span>
                <span className="info-value">{engineer.projectsCompleted || 'N/A'}</span>
              </div>
              
              <div className="info-row description">
                <span className="info-label">About:</span>
                <p className="info-value">{engineer.description || 'N/A'}</p>
              </div>
            </div>

            <button 
              className="engineerview-contact-details-button" 
              onClick={handleToggleContact}
            >
              {showContact ? 'Hide Contact Details' : 'Show Contact Details'}
            </button>

            {showContact && (
              <div className="engineerview-contact-details">
                <div className="info-row">
                  <span className="info-label">Name:</span>
                  <span className="info-value">{engineer.Name || 'N/A'}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Phone:</span>
                  <span className="info-value">{engineer.phoneNumber || 'N/A'}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Email:</span>
                  <span className="info-value">{engineer.email || 'N/A'}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Image Modal */}
        {selectedImage && (
          <div className="engineerview-modal-overlay" onClick={handleCloseModal}>
            <div className="engineerview-modal-content">
              <span 
                className="engineerview-close-button" 
                onClick={handleCloseModal}
              >
                ×
              </span>
              <img 
                src={selectedImage} 
                alt="Enlarged View" 
                className="engineerview-modal-image" 
              />
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default EngineerView;