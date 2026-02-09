import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import config from '../../../config';
import './hotelview.css'; // Create a CSS file for styling
import Navbar from '../../Navbar/Navbar';
import Footer from '../../Footer/Footer';

const HotelView = () => {
  const { id } = useParams(); // Get hotel ID from route parameters
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const response = await axios.get(`${config.apiURL}/hotelRoute/hotels/${id}`);
        setHotel(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
  
    if (id) fetchHotel();
  }, [id]);
  
  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
    setIsModalOpen(false);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <Navbar />
      <div className="hotelview-container">
        <div className="hotelview-card">
          {/* Hotel Image Preview */}
          <div className="hotelview-image-preview-container">
            {hotel.photos && hotel.photos.length > 0 ? (
              <img
                src={`${config.apiURL}/${hotel.photos[0]}`}
                alt="Hotel Preview"
                className="hotelview-image-preview"
              />
            ) : (
              <p>No images available</p>
            )}
            <div className="hotelview-image-grid">
              {hotel.photos.map((photo, index) => (
                <img
                  key={index}
                  src={`${config.apiURL}/${photo}`}
                  alt={`Hotel Image ${index + 1}`}
                  className="hotelview-image-item"
                  onClick={() => handleImageClick(`${config.apiURL}/${photo}`)}
                />
              ))}
            </div>
          </div>

          {/* Hotel Details */}
          <div className="hotelview-details-section">
            <h2 className="hotelview-title">{hotel.hotelName || 'N/A'}</h2>
            <div className="hotelview-info">
              <p><strong>HotelType:</strong> {hotel.roomType || 'N/A'}</p>
              <p><strong>Amenities:</strong> {hotel.amenities || 'N/A'}</p>
              <p><strong>Food Option:</strong> {hotel.foodOption || 'N/A'}</p>
              <p><strong>Price Per Night:</strong> {hotel.pricePerNight || 'N/A'} RS</p>
              <p><strong>Total Rooms:</strong> {hotel.totalRooms || 'N/A'}</p>
              <p><strong>Available Rooms:</strong> {hotel.availableRooms || 'N/A'}</p>
              <p><strong>Location:</strong> {hotel.location || 'N/A'}</p>
              <p><strong>Contact Name:</strong> {hotel.contactName || 'N/A'}</p>
              <p><strong>Contact Number:</strong> {hotel.contactNumber || 'N/A'}</p>
              <p><strong>Description:</strong> {hotel.description || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* Modal for Enlarged Image */}
        {isModalOpen && (
          <div className="hotelview-modal-overlay" onClick={handleCloseModal}>
            <div className="hotelview-modal-content">
              <span className="hotelview-close-button" onClick={handleCloseModal}>
                X
              </span>
              <img src={selectedImage} alt="Enlarged View" className="hotelview-modal-image" />
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default HotelView;
