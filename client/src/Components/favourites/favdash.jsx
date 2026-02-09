import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Snackbar,
  Alert,
  Box,
  Typography,
  CircularProgress,
} from "@mui/material";
import axios from "axios";
import config from "../../config";
import { FaHeart } from "react-icons/fa";
import { Carousel } from "react-responsive-carousel";
import './fav.css';
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

// Icon Background Component
const IconBackgroundGrid = () => {
  const icons = ['🏠︎', '🏢︎', '🏬︎', '🏭︎', '🏛︎', '🏗︎', '🏘︎', '🏚︎', '🏪︎', '🏫︎', '🏨︎', '🏩︎', '🏦︎', '🏗︎'];
  const rows = 12;
  const cols = 18;
  const iconSpacingX = 100 / (cols - 1);
  const iconSpacingY = 100 / (rows - 1);
  const iconGrid = [];
  
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      iconGrid.push({
        icon: icons[(row * cols + col) % icons.length],
        top: `${row * iconSpacingY}%`,
        left: `${col * iconSpacingX}%`,
      });
    }
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      overflow: 'hidden',
      zIndex: 0,
      pointerEvents: 'none',
    }}>
      {iconGrid.map((item, index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            fontSize: '28px',
            opacity: 0.08,
            color: '#667eea',
            transform: 'translate(-50%, -50%)',
            filter: 'grayscale(0.2)',
            top: item.top,
            left: item.left,
          }}
        >
          {item.icon}
        </div>
      ))}
    </div>
  );
};

const FavCategories = () => {
  const [tokenValid, setTokenValid] = useState(true);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarType, setSnackbarType] = useState('');
  const [favouriteData, setFavouriteData] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const categories = [
    { name: "Catering", endpoint: `${config.apiURL}/cateringRoute/catering` },
    { name: "Cement", endpoint: `${config.apiURL}/cementRoutes/cement` },
    { name: "Houses", endpoint: `${config.apiURL}/houseRoute/houses` },
    { name: "Interior", endpoint: `${config.apiURL}/interiorRoute/interior` },
    { name: "PG Hostels", endpoint: `${config.apiURL}/pgHostelRoute/pgHostel` },
    { name: "Pipe Wires", endpoint: `${config.apiURL}/pipeWiresRoute/pipewires` },
    { name: "Sand", endpoint: `${config.apiURL}/sandRoute/sand` },
    { name: "Steel", endpoint: `${config.apiURL}/steelRoute/steel` },
    { name: "Stone", endpoint: `${config.apiURL}/stoneRoute/stone` },
    { name: "Wood", endpoint: `${config.apiURL}/woodRoute/wood` },
    { name: "Land", endpoint: `${config.apiURL}/landRoute/lands` },
    { name: "hotel", endpoint: `${config.apiURL}/hotelRoute/hotels` },
  ];

  useEffect(() => {
    const checkTokenValidity = async () => {
      const token = localStorage.getItem("authToken");
      if (!token) {
        setTokenValid(false);
        handleError("No authentication token found. Redirecting to login...");
        return;
      }

      try {
        const response = await axios.post(`${config.apiURL}/api/validateToken`, { token });
        if (!response.data.valid) {
          setTokenValid(false);
          handleError("Invalid token. Please log in again.");
        }
      } catch (error) {
        handleError("An error occurred during token validation. Please try again later.");
        setTokenValid(false);
      }
    };

    const fetchFavourites = async () => {
      try {
        const response = await axios.get(`${config.apiURL}/favourites/all/${userId}`);
        setFavouriteData(response.data);
      } catch (error) {
        console.error("Error fetching favourites:", error);
        handleError("Error fetching favorites. Please try again later.");
      }
    };

    const fetchAllCategories = async () => {
      try {
        const categoryPromises = categories.map((category) => axios.get(category.endpoint));
        const responses = await Promise.all(categoryPromises);
        const allCategoryItems = responses.flatMap((response) => response.data);
        setAllCategories(allCategoryItems);
      } catch (error) {
        console.error("Error fetching categories:", error);
        handleError("Error fetching categories. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    checkTokenValidity();
    fetchFavourites();
    fetchAllCategories();
  }, [navigate, userId]);

  const handleError = (message) => {
    setSnackbarMessage(message);
    setOpenSnackbar(true);
    setTimeout(() => {
      navigate("/login");
    }, 2000);
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  const handleViewDetails = (item) => {
    const categoryRoutes = {
      catering: `/cateringview/${item._id}`,
      cement: `/cementview/${item._id}`,
      house: `/housesview/${item._id}`,
      interior: `/interiorview/${item._id}`,
      pghostel: `/pghostelview/${item._id}`,
      pipewire: `/pipewiresview/${item._id}`,
      sand: `/sandview/${item._id}`,
      steel: `/steelview/${item._id}`,
      stone: `/stoneview/${item._id}`,
      wood: `/woodview/${item._id}`,
      land: `/landview/${item._id}`,
      hotel:`/hotelview/${item._id}`,
    };

    const route = categoryRoutes[item.category];
    if (route) {
      navigate(route);
    } else {
      console.error("Unknown category");
    }
  };

  const handleRemoveFavourite = async (itemId) => {
    try {
      await axios.delete(`${config.apiURL}/favourites/remove`, {
        params: { userId, productId: itemId }
      });
      const updatedFavourites = favouriteData.filter(fav => fav.toString() !== itemId.toString());
      setFavouriteData(updatedFavourites);
      setSnackbarMessage("Successfully removed from favourites.");
      setSnackbarType("success");
      setOpenSnackbar(true);
    } catch (error) {
      console.error("Error removing favourite:", error);
      setSnackbarMessage("Failed to remove from favourites");
      setSnackbarType("error");
      setOpenSnackbar(true);
    }
  };

  if (loading) return (
    <>
      <IconBackgroundGrid />
      <Navbar />
      <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
        <CircularProgress />
      </Box>
      <Footer />
    </>
  );

  const favouriteItems = allCategories.filter((item) =>
    favouriteData.some((fav) => fav.toString() === item._id.toString())
  );

  if (!tokenValid) return null;

  return (
    <>
      <IconBackgroundGrid />
      <Navbar />
      <div className="favcategories-container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="favcategories-header">
          <h2>My Favourites</h2>
        </div>

        {favouriteItems.length === 0 ? (
          <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="50vh">
            <Typography variant="h6" color="textSecondary">
              No favourites yet!
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ marginTop: 1 }}>
              Start adding items to your favourites.
            </Typography>
          </Box>
        ) : (
          <div className="favcategories-card-grid">
            {favouriteItems.map((item, index) => (
              <div key={index} className="favcategories-card">
                <div className="favcategories-card-image-container">
                  {item.images && item.images.length > 0 ? (
                    <Carousel
                      showThumbs={false}
                      infiniteLoop
                      autoPlay
                      interval={3000}
                      showStatus={false}
                      dynamicHeight={false}
                    >
                      {item.images.map((image, imgIndex) => (
                        <div key={imgIndex}>
                          <img
                            src={`${config.apiURL}/${image}`}
                            alt={`${item.category} ${imgIndex + 1}`}
                            className="favcategories-card-image"
                          />
                        </div>
                      ))}
                    </Carousel>
                  ) : (
                    <img
                      src="https://via.placeholder.com/300x200"
                      alt="Placeholder"
                      className="favcategories-card-image"
                    />
                  )}
                </div>

                <div className="favcategories-like-container">
                  <div>
                    <h3 style={{ margin: "0 0 8px 0", fontSize: "18px", color: "#333" }}>
                      {item.name || item.title || "No Name"}
                    </h3>
                    <p style={{ margin: "0 0 5px 0", fontSize: "14px", color: "#666" }}>
                      <strong>Category:</strong> {item.category}
                    </p>
                    {item.price && (
                      <p style={{ margin: "0 0 5px 0", fontSize: "14px", color: "#666" }}>
                        <strong>Price:</strong> ₹{item.price}
                      </p>
                    )}
                    {item.location && (
                      <p style={{ margin: "0", fontSize: "14px", color: "#666" }}>
                        <strong>Location:</strong> {item.location}
                      </p>
                    )}
                  </div>
                  <FaHeart
                    className="heart-icon"
                    style={{ color: "red" }}
                    onClick={() => handleRemoveFavourite(item._id)}
                  />
                </div>

                <button
                  className="view-details-button"
                  onClick={() => handleViewDetails(item)}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}

        <Snackbar
          open={openSnackbar}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert onClose={handleCloseSnackbar} severity={snackbarType || "info"} sx={{ width: "100%" }}>
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </div>
      <Footer />
    </>
  );
};

export default FavCategories;