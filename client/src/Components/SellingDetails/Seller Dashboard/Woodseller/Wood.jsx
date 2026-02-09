import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { CircularProgress, Snackbar, Alert } from "@mui/material";
import config from "../../../../config";
import "./wood.css";

const CategoryWood1 = () => {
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
          `${config.apiURL}/woodRoute/GetUserWood`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setData(response.data);

        // Fetch like counts for each wood product
        const counts = await Promise.all(
          response.data.map(wood =>
            axios.get(`${config.apiURL}/favourites/count/${wood._id}`)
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
        const userFavourites = response.data.map(fav => fav.woodId);
        setFavourites(userFavourites);
      } catch (err) {
        console.error("Error fetching favourites:", err);
      }
    };

    fetchData();
    fetchFavourites();
  }, []);

  const handleViewDetailsClick = (woodId) => {
    navigate(`/Sellerwoodview/${woodId}`);
  };

  const handleAddToFavourites = async (woodId) => {
    const userId = localStorage.getItem("userId");
    try {
      if (favourites.includes(woodId)) {
        await axios.delete(`${config.apiURL}/favourites/remove`, {
          params: { userId, productId: woodId },
        });
        setFavourites((prev) => prev.filter(id => id !== woodId));
      } else {
        await axios.post(`${config.apiURL}/favourites/add`, {
          userId,
          productId: woodId,
        });
        setFavourites((prev) => [...prev, woodId]);
      }
      const { data: countData } = await axios.get(
        `${config.apiURL}/favourites/count/${woodId}`
      );
      setLikeCounts((prevCounts) => ({
        ...prevCounts,
        [woodId]: countData.count,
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
      <div className="wood21-loading-container">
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
    <div className="wood21-category-container">
      <div className="wood21-header-container">
        <h2>Wood Products</h2>
      </div>

      <div className="wood21-card-container">
        {data.map((wood) => {
          const woodId = wood._id;

          return (
            <div
              key={woodId}
              className={`wood21-card ${favourites.includes(woodId) ? 'favourite' : ''}`}
              onClick={() => handleViewDetailsClick(woodId)}
            >
              <div className="wood21-card-content">
                <div className="wood21-header">
                  <h3>{wood.wood}</h3>
                  <p className="wood21-price">{wood.price} RS</p>
                </div>

                <Carousel
                  showThumbs={false}
                  infiniteLoop
                  autoPlay
                  stopOnHover
                  dynamicHeight
                  className="wood21-carousel"
                >
                  {wood.images.map((photo, idx) => (
                    <div key={idx}>
                      <img
                        src={`${config.apiURL}/${photo}`}
                        alt={`Wood ${wood.wood}`}
                        className="wood21-image"
                      />
                    </div>
                  ))}
                </Carousel>

                <div className="wood21-like-container">
                  <span className="wood21-like-count">
                    {likeCounts[woodId] || 0} Likes
                  </span>
                </div>

                <h4>{wood.name}</h4>
                <p><strong>Seller:</strong> {wood.name}</p>
                <p><strong>Thickness:</strong> {wood.thickness}</p>
                <p><strong>Quantity:</strong> {wood.quantity}</p>
                <p><strong>Location:</strong> {wood.district}, {wood.state}</p>

                <div className="wood21-card-buttons">
                  <button
                    onClick={() => handleViewDetailsClick(woodId)}
                    className="wood21-view-details-button"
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

export default CategoryWood1;
