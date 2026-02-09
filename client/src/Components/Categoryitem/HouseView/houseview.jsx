import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import config from '../../../config';
import './houseview.css';
import Navbar from '../../Navbar/Navbar';
import Footer from '../../Footer/Footer';

const HouseView = () => {
  const { id } = useParams();
  const [house, setHouse] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    axios
      .get(`${config.apiURL}/houseRoute/house/${id}`)
      .then(res => setHouse(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!house) {
    return (
      <>
        <Navbar />
        <div className="skeleton-container">
          <div className="skeleton-image"></div>
          <div className="skeleton-text"></div>
          <div className="skeleton-text small"></div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="houseview-container">
        <div className="houseview-card fade-slide">

          {/* IMAGE SECTION */}
          <div className="houseview-image-preview-container">
            <span className="price-badge">₹ {house.price}</span>

            <img
              src={`${config.apiURL}/${house.photos[0]}`}
              alt="House"
              className="houseview-image-preview"
            />

            <div className="feature-chips">
              <span>{house.bedrooms} BHK</span>
              <span>{house.bathrooms} Bath</span>
              <span>{house.superBuiltupArea} sqft</span>
            </div>

            <div className="houseview-image-grid">
              {house.photos.map((p, i) => (
                <img
                  key={i}
                  src={`${config.apiURL}/${p}`}
                  className="houseview-image-item"
                  onClick={() => {
                    setSelectedImage(`${config.apiURL}/${p}`);
                    setIsModalOpen(true);
                  }}
                />
              ))}
            </div>
          </div>

          {/* DETAILS */}
          <div className="houseview-details-section fade-up">
            <h2 className="houseview-title">{house.adTitle}</h2>

            <p className="location-text">
              📍 {house.location}, {house.districtName}
            </p>

            <div className="houseview-info">
              <p><strong>Type:</strong> {house.type}</p>
              <p><strong>Furnishing:</strong> {house.furnishing}</p>
              <p><strong>Status:</strong> {house.constructionStatus}</p>
              <p><strong>Listed By:</strong> {house.listedBy}</p>
              <p><strong>Description:</strong> {house.description}</p>
            </div>

            <button className="houseview-favorite-button">
              ❤️ Add to Favorites
            </button>
          </div>
        </div>

        {/* MODAL */}
        {isModalOpen && (
          <div className="houseview-modal-overlay" onClick={() => setIsModalOpen(false)}>
            <div className="houseview-modal-content">
              <img src={selectedImage} className="houseview-modal-image" />
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default HouseView;
