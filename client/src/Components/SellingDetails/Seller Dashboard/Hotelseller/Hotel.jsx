import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import config from "../../../../config";
import CircularProgress from "@mui/material/CircularProgress";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import "./hotel.css";

const HotelViewseller = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favourites, setFavourites] = useState([]);
  const [likeCounts, setLikeCounts] = useState({});
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const navigate = useNavigate();

  const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  });

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoading(true);
        
        // Fetch hotels data
        const response = await axios.get(
          `${config.apiURL}/hotelRoute/GetUserHotel`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` },
          }
        );
        setHotels(response.data);

        // Fetch like counts
        const counts = await Promise.all(response.data.map(hotel =>
          axios.get(`${config.apiURL}/favourites/count/${hotel._id}`)
        ));
        const likeCountMap = counts.reduce((acc, curr, index) => {
          acc[response.data[index]._id] = curr.data.count;
          return acc;
        }, {});
        setLikeCounts(likeCountMap);
        
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    const fetchFavourites = async () => {
      const userId = localStorage.getItem("userId");
      try {
        const response = await axios.get(`${config.apiURL}/favourites/all/${userId}`);
        const userFavourites = response.data.map(fav => fav.hotel);
        setFavourites(userFavourites);
      } catch (err) {
        console.error("Error fetching favourites:", err);
      }
    };

    fetchHotels();
    fetchFavourites();
  }, []);

  const handleViewDetailsClick = (hotelId) => {
    navigate(`/Sellerhotelview/${hotelId}`);
  };

  const handleAddToFavourites = async (hotelId) => {
    const userId = localStorage.getItem("userId");
    try {
      if (favourites.includes(hotelId)) {
        await axios.delete(`${config.apiURL}/favourites/remove`, {
          params: { userId, productId: hotelId }
        });
        setFavourites((prev) => prev.filter(id => id !== hotelId));
      } else {
        await axios.post(`${config.apiURL}/favourites/add`, { userId, productId: hotelId });
        setFavourites((prev) => [...prev, hotelId]);
      }
      const { data: countData } = await axios.get(`${config.apiURL}/favourites/count/${hotelId}`);
      setLikeCounts((prevCounts) => ({
        ...prevCounts,
        [hotelId]: countData.count
      }));
    } catch (err) {
      console.error("Error updating favourites:", err);
    }
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };

  if (loading) {
    return (
      <div className="hotel-loading-container">
        <CircularProgress />
      </div>
    );
  }

  if (error) {
    return (
      <>
        <p>Error: {error}</p>
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
        >
          <Alert onClose={handleCloseSnackbar} severity="error">
            {error}
          </Alert>
        </Snackbar>
      </>
    );
  }

  return (
    <div className="hotel-category-container">
      <div className="hotel-header-container">
        <h2>Hotels for Rent & Stay</h2>
      </div>

      <div className="hotel-card-container">
        {hotels.map((hotel) => {
          const productId = hotel._id;

          return (
            <div
              key={productId}
              className={`hotel-card ${favourites.includes(productId) ? 'favourite' : ''}`}
              onClick={() => handleViewDetailsClick(productId)}
            >
              <div className="hotel-card-content">
                <div className="hotel-header">
                  <h3>{hotel.name}</h3>
                  <p className="hotel-price" style={{ color: "green" }}>
                    {hotel.pricePerNight} RS / Night
                  </p>
                </div>
                <Carousel
                  showThumbs={false}
                  infiniteLoop
                  autoPlay
                  stopOnHover
                  dynamicHeight
                  className="hotel-carousel"
                >
                  {hotel.photos.map((photo, idx) => (
                    <div key={idx}>
                      <img src={`${config.apiURL}/${photo}`} alt={`Hotel ${hotel.name}`} />
                    </div>
                  ))}
                </Carousel>

                <div className="hotel-like-container">
                  <span className="hotel-like-count">
                    {likeCounts[productId] || 0} Likes
                  </span>
                </div>
                <br />

                <p><strong>Location:</strong> {hotel.location}</p>
                <p><strong>Amenities:</strong> {hotel.amenities.join(", ")}</p>
                <p><strong>Rating:</strong> {hotel.rating} ⭐</p>

                <div className="hotel-card-buttons">
                  <button
                    onClick={() => handleViewDetailsClick(productId)}
                    className="hotel-view-details-button"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert onClose={handleCloseSnackbar} severity="error">
          Please login to view hotels.
        </Alert>
      </Snackbar>
    </div>
  );
};

export default HotelViewseller;
