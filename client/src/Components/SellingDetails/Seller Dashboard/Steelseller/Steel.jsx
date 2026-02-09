import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { CircularProgress, Snackbar, Alert } from "@mui/material";
import config from "../../../../config";
import "./steel.css";

const CategorySteel1 = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favourites, setFavourites] = useState([]);
  const [likeCounts, setLikeCounts] = useState({});
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("authToken");

      if (!token) {
        setSnackbarMessage("Please log in");
        setSnackbarOpen(true);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await axios.get(
          `${config.apiURL}/steelRoute/GetUserSteel`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setData(response.data);

        // Fetch like counts for each steel product
        const counts = await Promise.all(
          response.data.map(steel =>
            axios.get(`${config.apiURL}/favourites/count/${steel._id}`)
          )
        );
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
        const response = await axios.get(
          `${config.apiURL}/favourites/all/${userId}`
        );
        const userFavourites = response.data.map(fav => fav.steelId);
        setFavourites(userFavourites);
      } catch (err) {
        console.error("Error fetching favourites:", err);
      }
    };

    fetchData();
    fetchFavourites();
  }, []);

  const handleViewDetailsClick = (steelId) => {
    navigate(`/Sellersteelview/${steelId}`);
  };

  const handleAddToFavourites = async (steelId) => {
    const userId = localStorage.getItem("userId");
    try {
      if (favourites.includes(steelId)) {
        await axios.delete(`${config.apiURL}/favourites/remove`, {
          params: { userId, productId: steelId },
        });
        setFavourites((prev) => prev.filter(id => id !== steelId));
      } else {
        await axios.post(`${config.apiURL}/favourites/add`, {
          userId,
          productId: steelId,
        });
        setFavourites((prev) => [...prev, steelId]);
      }
      const { data: countData } = await axios.get(
        `${config.apiURL}/favourites/count/${steelId}`
      );
      setLikeCounts((prevCounts) => ({
        ...prevCounts,
        [steelId]: countData.count,
      }));
    } catch (err) {
      console.error("Error updating favourites:", err);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  if (loading) {
    return (
      <div className="steel21-loading-container">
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
    <div className="steel21-category-container">
      <div className="steel21-header-container">
        <h2>Steel Products</h2>
      </div>

      <div className="steel21-card-container">
        {data.map((steel) => {
          const steelId = steel._id;

          return (
            <div
              key={steelId}
              className={`steel21-card ${favourites.includes(steelId) ? 'favourite' : ''}`}
              onClick={() => handleViewDetailsClick(steelId)}
            >
              <div className="steel21-card-content">
                <div className="steel21-header">
                  <h3>{steel.brand}</h3>
                  <p className="steel21-price">{steel.price} RS</p>
                </div>

                <Carousel
                  showThumbs={false}
                  infiniteLoop
                  autoPlay
                  stopOnHover
                  dynamicHeight
                  className="steel21-carousel"
                >
                  {steel.images.map((photo, idx) => (
                    <div key={idx}>
                      <img
                        src={`${config.apiURL}/${photo}`}
                        alt={`Steel ${steel.name}`}
                        className="steel21-image"
                      />
                    </div>
                  ))}
                </Carousel>

                <div className="steel21-like-container">
                  <span className="steel21-like-count">
                    {likeCounts[steelId] || 0} Likes
                  </span>
                </div>

                <h4>{steel.name}</h4>
                <p><strong>Seller:</strong> {steel.name}</p>
                <p><strong>Category:</strong> {steel.steelCategory}</p>
                <p><strong>Type:</strong> {steel.steelType}</p>
                <p><strong>Thickness:</strong> {steel.steelThickness}</p>
                <p><strong>Length:</strong> {steel.meter}</p>
                <p><strong>Location:</strong> {steel.district}, {steel.state}</p>

                <div className="steel21-card-buttons">
                  <button
                    onClick={() => handleViewDetailsClick(steelId)}
                    className="steel21-view-details-button"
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
        <Alert onClose={handleCloseSnackbar} severity="warning">
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default CategorySteel1;
