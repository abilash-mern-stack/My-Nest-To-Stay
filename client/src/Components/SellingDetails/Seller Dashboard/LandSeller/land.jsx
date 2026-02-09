import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import config from "../../../../config";
import CircularProgress from "@mui/material/CircularProgress";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import "./land.css";

const CategoryLand1 = () => {
  const [lands, setLands] = useState([]);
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
    const fetchLandData = async () => {
      try {
        setLoading(true);

        // Fetch user's lands
        const response = await axios.get(
          `${config.apiURL}/landRoute/GetUserLand`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` },
          }
        );
        setLands(response.data);

        // Fetch like counts
        const counts = await Promise.all(response.data.map(land =>
          axios.get(`${config.apiURL}/favourites/count/${land._id}`)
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
        const userFavourites = response.data.map(fav => fav.landId);
        setFavourites(userFavourites);
      } catch (err) {
        console.error("Error fetching favourites:", err);
      }
    };

    fetchLandData();
    fetchFavourites();
  }, []);

  const handleViewDetailsClick = (landId) => {
    navigate(`/Sellerlandview/${landId}`);
  };

  const handleAddToFavourites = async (landId) => {
    const userId = localStorage.getItem("userId");
    try {
      if (favourites.includes(landId)) {
        await axios.delete(`${config.apiURL}/favourites/remove`, {
          params: { userId, productId: landId } // Change landId to productId
        });
        setFavourites((prev) => prev.filter(id => id !== landId));
      } else {
        await axios.post(`${config.apiURL}/favourites/add`, { userId, productId: landId }); // Change landId to productId
        setFavourites((prev) => [...prev, landId]);
      }
      const { data: countData } = await axios.get(`${config.apiURL}/favourites/count/${landId}`);
      setLikeCounts((prevCounts) => ({
        ...prevCounts,
        [landId]: countData.count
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
      <div className="land21-loading-container">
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
    <div className="land21-category-container">
      <div className="land21-header-container">
        <h2>Land Rent & Sale</h2>
      </div>

      <div className="land21-card-container">
        {lands.map((land) => {
          const productId = land._id;

          return (
            <div
              key={productId}
              className={`land21-card ${favourites.includes(productId) ? 'favourite' : ''}`}
              onClick={() => handleViewDetailsClick(productId)}
            >
              <div className="land21-card-content">
                <div className="land21-header">
                  <h3>{land.projectName}</h3>
                  <p className="land21-price" style={{ color: "green" }}>{land.price} RS</p>
                </div>
                <Carousel
                  showThumbs={false}
                  infiniteLoop
                  autoPlay
                  stopOnHover
                  dynamicHeight
                  className="land21-carousel"
                >
                  {land.photos.map((photo, idx) => (
                    <div key={idx}>
                      <img src={`${config.apiURL}/${photo}`} alt={`Land ${land.projectName}`} />
                    </div>
                  ))}
                </Carousel>

                <div className="land21-like-container">
                  <span className="land21-like-count">{likeCounts[productId] || 0} Likes</span>
                </div>
                <br />

                <h4>{land.purpose}</h4>
                <p><strong>Location:</strong>{land.location}</p>
                <p><strong>State:</strong>{land.stateName}</p>
                <p><strong>City:</strong>{land.cityName}</p>
                <p><strong>Area:</strong>{land.landArea} sq.ft</p>

                <div className="land21-card-buttons">
                  <button onClick={() => handleViewDetailsClick(productId)} className="land21-view-details-button">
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
          Please login to view lands.
        </Alert>
      </Snackbar>
    </div>
  );
};

export default CategoryLand1;
