import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Navbar from "../../Navbar/Navbar";
import Footer from "../../Footer/Footer";
import LandFilter from "./landFilter"; 
import './landall.css'; 
import config from "../../../config";

const LandList = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    facing: "",
    facilities: [],
    budget: { min: "", max: "" },
    listedBy: "",
    squareFeet: { min: "", max: "" }
  });
  const [favourites, setFavourites] = useState([]);
  const [likeCounts, setLikeCounts] = useState({});

  const navigate = useNavigate();
  const landRoute = `${config.apiURL}/landRoute/lands`; 

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(landRoute);
        const landsArray = response.data.lands;
        setData(landsArray);
        
        const counts = await Promise.all(landsArray.map(land =>
          axios.get(`${config.apiURL}/favourites/count/${land._id}`)
        ));

        const likeCountMap = counts.reduce((acc, curr, index) => {
          acc[landsArray[index]._id] = curr.data.count;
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
      const userId = getUserId();
      try {
        const response = await axios.get(`${config.apiURL}/favourites/all/${userId}`);
        setFavourites(response.data);
      } catch (err) {
        console.error('Error fetching favourites:', err);
      }
    };

    fetchData();
    fetchFavourites();
  }, []);

  const getUserId = () => {
    return localStorage.getItem('userId');
  };

  const handleCardClick = (landId) => {
    navigate(`/landview/${landId}`);
  };

  const handleAddToFavourites = async (landId) => {
    const userId = getUserId();
    if (!userId) {
      setTimeout(() => {
        navigate('/Login');
      }, 1500);
      return;
    }

    try {
      if (favourites.includes(landId)) {
        await axios.delete(`${config.apiURL}/favourites/remove`, { params: { userId, productId: landId } });
        setFavourites((prevFavourites) => prevFavourites.filter((id) => id !== landId));
      } else {
        await axios.post(`${config.apiURL}/favourites/add`, { userId, productId: landId });
        setFavourites((prevFavourites) => [...prevFavourites, landId]);
      }

      const { data: countData } = await axios.get(`${config.apiURL}/favourites/count/${landId}`);
      setLikeCounts((prevCounts) => ({
        ...prevCounts,
        [landId]: countData.count
      }));
    } catch (err) {
      console.error('Error updating favourites:', err);
    }
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      [filterType]: value
    }));
  };

  const applyFilters = () => {
    // Filtering happens automatically through the filteredData calculation
  };

  const filteredData = data.filter((land) => {
    const query = searchQuery.toLowerCase();
    const matchesQuery = 
      (land.projectName && land.projectName.toLowerCase().includes(query)) ||
      (land.location && land.location.toLowerCase().includes(query)) ||
      (land.facilities && land.facilities.some(facility => facility.toLowerCase().includes(query))) ||
      (land.landArea && land.landArea.toString().toLowerCase().includes(query)) ||
      (land.price && land.price.toString().toLowerCase().includes(query));

    const matchesFacing = filters.facing ? 
      land.facing?.toLowerCase() === filters.facing.toLowerCase() : true;
    
    const matchesFacilities = filters.facilities.length > 0 ?
      filters.facilities.every(facility => 
        land.facilities?.map(f => f.toLowerCase()).includes(facility.toLowerCase())
      ) : true;
    
    const matchesBudget = 
      (filters.budget.min === "" || land.price >= Number(filters.budget.min)) && 
      (filters.budget.max === "" || land.price <= Number(filters.budget.max));
    
    const matchesListedBy = filters.listedBy ? 
      land.listedBy?.toLowerCase() === filters.listedBy.toLowerCase() : true;
    
    const matchesSquareFeet = 
      (filters.squareFeet.min === "" || land.landArea >= Number(filters.squareFeet.min)) && 
      (filters.squareFeet.max === "" || land.landArea <= Number(filters.squareFeet.max));

    return matchesQuery && matchesFacing && matchesFacilities && matchesBudget && 
           matchesListedBy && matchesSquareFeet;
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <Navbar />
      <div className="landall-container">
        <div className="landall-header-container">
          <h2>Land</h2>
        </div>
        <LandFilter
          filters={filters}
          onFilterChange={handleFilterChange}
          applyFilters={applyFilters}
        />

        <div className="landall-content">
          <div className="landall-card-container">
            {filteredData.length === 0 ? (
              <p>No lands available matching your criteria. Please try different filters.</p>
            ) : (
              filteredData.map((land) => {
                const landId = land._id;
                return (
                  <div key={landId} className="landall-card" onClick={() => handleCardClick(landId)}>
                    <div className="landall-card-header">
                      <p className="landall-area-price">
                        <span className="landall-area">{land.landArea} sq ft</span>
                        <span className="landall-price">${land.price}</span>
                      </p>
                    </div>
                    <Carousel
                      showThumbs={false}
                      infiniteLoop
                      autoPlay
                      stopOnHover
                      dynamicHeight
                      className="landall-carousel"
                    >
                      {land.photos.map((photo, idx) => (
                        <div key={idx}>
                          <img src={`${config.apiURL}/${photo}`} alt={`Land ${idx}`} className="landall-carousel-image" />
                        </div>
                      ))}
                    </Carousel>
                    <div className="landall-card-content">
                      <h3>{land.projectName}</h3>
                      <p><strong>Location:</strong> {land.location}</p>
                      <p><strong>Facing:</strong> {land.facing}</p>
                      <p><strong>Facilities:</strong> {land.facilities.join(', ')}</p>
                      <div className="landall-card-buttons">
                        <button className="landall-view-details-button" onClick={() => handleCardClick(landId)}>View Details</button>
                        <button 
                          className={`landall-like-button ${favourites.includes(landId) ? 'favourite' : ''}`} 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToFavourites(landId);
                          }}
                        >
                          {likeCounts[landId] || 0} Likes
                          <i className={`fa ${favourites.includes(landId) ? 'fa-heart' : 'fa-heart-o'}`}></i>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default LandList;