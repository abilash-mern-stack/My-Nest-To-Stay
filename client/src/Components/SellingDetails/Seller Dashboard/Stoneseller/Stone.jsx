import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { CircularProgress, Snackbar, Alert } from "@mui/material";
import config from "../../../../config";
import "./stone.css";

const CategoryStone1 = () => {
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
          `${config.apiURL}/stoneRoute/GetUserStone`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setData(response.data);

        // Fetch like counts for each stone product
        const counts = await Promise.all(
          response.data.map(stone =>
            axios.get(`${config.apiURL}/favourites/count/${stone._id}`)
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
        const userFavourites = response.data.map(fav => fav.stoneId);
        setFavourites(userFavourites);
      } catch (err) {
        console.error("Error fetching favourites:", err);
      }
    };

    fetchData();
    fetchFavourites();
  }, []);

  const handleViewDetailsClick = (stoneId) => {
    navigate(`/Sellerstoneview/${stoneId}`);
  };

  const handleAddToFavourites = async (stoneId) => {
    const userId = localStorage.getItem("userId");
    try {
      if (favourites.includes(stoneId)) {
        await axios.delete(`${config.apiURL}/favourites/remove`, {
          params: { userId, productId: stoneId },
        });
        setFavourites((prev) => prev.filter(id => id !== stoneId));
      } else {
        await axios.post(`${config.apiURL}/favourites/add`, {
          userId,
          productId: stoneId,
        });
        setFavourites((prev) => [...prev, stoneId]);
      }
      const { data: countData } = await axios.get(
        `${config.apiURL}/favourites/count/${stoneId}`
      );
      setLikeCounts((prevCounts) => ({
        ...prevCounts,
        [stoneId]: countData.count,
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
      <div className="stone21-loading-container">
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
    <div className="stone21-category-container">
      <div className="stone21-header-container">
        <h2>Stone Products</h2>
      </div>

      <div className="stone21-card-container">
        {data.map((stone) => {
          const stoneId = stone._id;

          return (
            <div
              key={stoneId}
              className={`stone21-card ${favourites.includes(stoneId) ? 'favourite' : ''}`}
              onClick={() => handleViewDetailsClick(stoneId)}
            >
              <div className="stone21-card-content">
                <div className="stone21-header">
                  <h3>{stone.stoneCategory}</h3>
                  <p className="stone21-price">{stone.price} RS</p>
                </div>

                <Carousel
                  showThumbs={false}
                  infiniteLoop
                  autoPlay
                  stopOnHover
                  dynamicHeight
                  className="stone21-carousel"
                >
                  {stone.images.map((photo, idx) => (
                    <div key={idx}>
                      <img
                        src={`${config.apiURL}/${photo}`}
                        alt={`Stone ${stone.stoneCategory}`}
                        className="stone21-image"
                      />
                    </div>
                  ))}
                </Carousel>

                <div className="stone21-like-container">
                  <span className="stone21-like-count">
                    {likeCounts[stoneId] || 0} Likes
                  </span>
                </div>

                <h4>{stone.name}</h4>
                <p><strong>Seller:</strong> {stone.name}</p>
                <p><strong>Type:</strong> {stone.stoneType}</p>
                <p><strong>Quantity:</strong> {stone.quantity}</p>
                <p><strong>Location:</strong> {stone.district}, {stone.state}</p>

                <div className="stone21-card-buttons">
                  <button
                    onClick={() => handleViewDetailsClick(stoneId)}
                    className="stone21-view-details-button"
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

export default CategoryStone1;
