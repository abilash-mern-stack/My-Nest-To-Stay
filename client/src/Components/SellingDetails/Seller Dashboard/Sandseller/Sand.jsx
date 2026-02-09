import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { CircularProgress, Snackbar, Alert } from "@mui/material";
import config from "../../../../config";
import "./sand.css";

const CategorySand1 = () => {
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
          `${config.apiURL}/sandRoute/GetUserSand`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setData(response.data);

        // Fetch like counts for each sand product
        const counts = await Promise.all(
          response.data.map(sand =>
            axios.get(`${config.apiURL}/favourites/count/${sand._id}`)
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
        const userFavourites = response.data.map(fav => fav.sandId);
        setFavourites(userFavourites);
      } catch (err) {
        console.error("Error fetching favourites:", err);
      }
    };

    fetchData();
    fetchFavourites();
  }, []);

  const handleViewDetailsClick = (sandId) => {
    navigate(`/Sellersandview/${sandId}`);
  };

  const handleAddToFavourites = async (sandId) => {
    const userId = localStorage.getItem("userId");
    try {
      if (favourites.includes(sandId)) {
        await axios.delete(`${config.apiURL}/favourites/remove`, {
          params: { userId, productId: sandId },
        });
        setFavourites((prev) => prev.filter(id => id !== sandId));
      } else {
        await axios.post(`${config.apiURL}/favourites/add`, {
          userId,
          productId: sandId,
        });
        setFavourites((prev) => [...prev, sandId]);
      }
      const { data: countData } = await axios.get(
        `${config.apiURL}/favourites/count/${sandId}`
      );
      setLikeCounts((prevCounts) => ({
        ...prevCounts,
        [sandId]: countData.count,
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
      <div className="sand21-loading-container">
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
    <div className="sand21-category-container">
      <div className="sand21-header-container">
        <h2>Sand Products</h2>
      </div>

      <div className="sand21-card-container">
        {data.map((sand) => {
          const sandId = sand._id;

          return (
            <div
              key={sandId}
              className={`sand21-card ${favourites.includes(sandId) ? 'favourite' : ''}`}
              onClick={() => handleViewDetailsClick(sandId)}
            >
              <div className="sand21-card-content">
                <div className="sand21-header">
                  <h3>{sand.sandType}</h3>
                  <p className="sand21-price">{sand.price} RS</p>
                </div>

                <Carousel
                  showThumbs={false}
                  infiniteLoop
                  autoPlay
                  stopOnHover
                  dynamicHeight
                  className="sand21-carousel"
                >
                  {sand.images.map((photo, idx) => (
                    <div key={idx}>
                      <img
                        src={`${config.apiURL}/${photo}`}
                        alt={`Sand ${sand.name}`}
                        className="sand21-image"
                      />
                    </div>
                  ))}
                </Carousel>

                <div className="sand21-like-container">
                  <span className="sand21-like-count">
                    {likeCounts[sandId] || 0} Likes
                  </span>
                </div>

                <h4>{sand.name}</h4>
                <p><strong>Seller:</strong> {sand.name}</p>
                <p><strong>Quantity:</strong> {sand.quantity}</p>
                <p><strong>Location:</strong> {sand.city}, {sand.district}, {sand.state}</p>

                <div className="sand21-card-buttons">
                  <button
                    onClick={() => handleViewDetailsClick(sandId)}
                    className="sand21-view-details-button"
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

export default CategorySand1;
