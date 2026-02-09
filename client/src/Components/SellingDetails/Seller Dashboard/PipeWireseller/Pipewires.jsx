import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { CircularProgress, Snackbar, Alert } from "@mui/material";
import config from "../../../../config";
import "./pipewire.css";

const CategoryPipeWires1 = () => {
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
          `${config.apiURL}/pipeWiresRoute/GetUserPipeWire`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setData(response.data);

        // Fetch like counts for each pipe or wire product
        const counts = await Promise.all(
          response.data.map(item =>
            axios.get(`${config.apiURL}/favourites/count/${item._id}`)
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
        const userFavourites = response.data.map(fav => fav.productId);
        setFavourites(userFavourites);
      } catch (err) {
        console.error("Error fetching favourites:", err);
      }
    };

    fetchData();
    fetchFavourites();
  }, []);

  const handleViewDetailsClick = (itemId) => {
    navigate(`/Sellerpipe&wireview/${itemId}`);
  };

  const handleAddToFavourites = async (itemId) => {
    const userId = localStorage.getItem("userId");
    try {
      if (favourites.includes(itemId)) {
        await axios.delete(`${config.apiURL}/favourites/remove`, {
          params: { userId, productId: itemId },
        });
        setFavourites(prev => prev.filter(id => id !== itemId));
      } else {
        await axios.post(`${config.apiURL}/favourites/add`, {
          userId,
          productId: itemId,
        });
        setFavourites(prev => [...prev, itemId]);
      }
      const { data: countData } = await axios.get(
        `${config.apiURL}/favourites/count/${itemId}`
      );
      setLikeCounts(prevCounts => ({
        ...prevCounts,
        [itemId]: countData.count,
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
      <div className="pipewire21-loading-container">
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
    <div className="pipewire21-category-container">
      <div className="pipewire21-header-container">
        <h2>Pipe & Wire Products</h2>
      </div>

      <div className="pipewire21-card-container">
        {data.map((item) => {
          const itemId = item._id;
          const isFavourite = favourites.includes(itemId);

          return (
            <div
              key={itemId}
              className={`pipewire21-card ${isFavourite ? "favourite" : ""}`}
              onClick={() => handleViewDetailsClick(itemId)}
            >
              <div className="pipewire21-card-content">
                <div className="pipewire21-header">
                  <h3>{item.Type === "Pipes" ? item.pipeBrand : item.wireBrand}</h3>
                  <p className="pipewire21-price">{item.price} RS</p>
                </div>

                <Carousel
                  showThumbs={false}
                  infiniteLoop
                  autoPlay
                  stopOnHover
                  dynamicHeight
                  className="pipewire21-carousel"
                >
                  {item.images.map((photo, idx) => (
                    <div key={idx}>
                      <img
                        src={`${config.apiURL}/${photo}`}
                        alt={`${item.Type} ${item.name}`}
                        className="pipewire21-image"
                      />
                    </div>
                  ))}
                </Carousel>

                <div className="pipewire21-like-container">
                  <span className="pipewire21-like-count">
                    {likeCounts[itemId] || 0} Likes
                  </span>
                </div>

                <h4>{item.name}</h4>
                <p><strong>Seller:</strong> {item.name}</p>

                {item.Type === "Pipes" ? (
                  <>
                    <p><strong>Diameter:</strong> {item.pipeDiameter}</p>
                    <p><strong>Length:</strong> {item.pipeLength}</p>
                    <p><strong>City:</strong> {item.city}</p>
                  </>
                ) : (
                  <>
                    <p><strong>Wire Type:</strong> {item.wireType}</p>
                    <p><strong>Length:</strong> {item.wireLength}</p>
                    <p><strong>City:</strong> {item.city}</p>
                  </>
                )}

                <div className="pipewire21-card-buttons">
                  <button
                    onClick={() => handleViewDetailsClick(itemId)}
                    className="pipewire21-view-details-button"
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

export default CategoryPipeWires1;
