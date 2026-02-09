import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import config from "../../../config";
import './houseall.css';
import Navbar from '../../Navbar/Navbar';
import Footer from '../../Footer/Footer';
import { Snackbar } from '@mui/material';
import HouseFilter from './HouseFilter';

const CategoryHouseall = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favourites, setFavourites] = useState([]);
  const [likeCounts, setLikeCounts] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  
  // ✅ UPDATED: Removed listedBy, added purpose
  const [filters, setFilters] = useState({
    bhk: '',
    facing: '',
    minBudget: '',
    maxBudget: '',
    purpose: '', // ✅ NEW: Sale or Rent/Lease
    location: '', 
  });
  
  const [appliedFilters, setAppliedFilters] = useState({
    bhk: '',
    facing: '',
    minBudget: '',
    maxBudget: '',
    purpose: '', // ✅ NEW
    location: '', 
  });
  
  const navigate = useNavigate();
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const houseRoute = `${config.apiURL}/houseRoute/houses`;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(houseRoute);
        setData(response.data);
        const counts = await Promise.all(response.data.map(house =>
          axios.get(`${config.apiURL}/favourites/count/${house._id}`)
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

  const handleCardClick = (productId) => {
    navigate(`/houseview/${productId}`);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const handleViewDetailsClick = (productId) => {
    navigate(`/houseview/${productId}`);
  };

  const handleAddToFavourites = async (houseId) => {
    const userId = getUserId();
    const productId = houseId;

    if (!userId) {
      setSnackbarOpen(true);
      setTimeout(() => {
        navigate('/Login'); 
      }, 1500);
      return; 
    }

    try {
      if (favourites.includes(productId)) {
        await axios.delete(`${config.apiURL}/favourites/remove`, {
          params: { userId, productId }
        });
        setFavourites((prevFavourites) => prevFavourites.filter((id) => id !== productId));
      } else {
        await axios.post(`${config.apiURL}/favourites/add`, { userId, productId });
        setFavourites((prevFavourites) => [...prevFavourites, productId]);
      }
      const { data: countData } = await axios.get(`${config.apiURL}/favourites/count/${productId}`);
      setLikeCounts((prevCounts) => ({
        ...prevCounts,
        [productId]: countData.count
      }));
    } catch (err) {
      console.error('Error updating favourites:', err);
    }
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      setSearchQuery(e.target.value);
    }
  };

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleApplyFilters = () => {
    setAppliedFilters({...filters});
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  // ✅ UPDATED: Filter logic with purpose instead of listedBy
  const filteredData = data.filter(house => {
    const { adTitle, projectName, location, price, bedrooms, facing, purpose } = house;
    const query = searchQuery.toLowerCase();
    const queryNumber = parseFloat(searchQuery);
    const isNumericQuery = !isNaN(queryNumber) && searchQuery.trim() !== '';

    const matchesSearch = searchQuery === '' ? true :
      (adTitle && adTitle.toLowerCase().includes(query)) ||
      (projectName && projectName.toLowerCase().includes(query)) ||
      (location && location.toLowerCase().includes(query)) ||
      (isNumericQuery && price >= queryNumber);

    const matchesBHK = appliedFilters.bhk === '' ? true :
      appliedFilters.bhk === '4+' 
        ? bedrooms >= 4
        : bedrooms.toString() === appliedFilters.bhk;

    const matchesFacing = appliedFilters.facing === '' ? true : 
      facing === appliedFilters.facing;

    const matchesBudget =
      (appliedFilters.minBudget === '' ? true : price >= appliedFilters.minBudget) &&
      (appliedFilters.maxBudget === '' ? true : price <= appliedFilters.maxBudget);

    // ✅ NEW: Purpose filter (Sale or Rent/Lease)
    const matchesPurpose = appliedFilters.purpose === '' ? true : 
      purpose === appliedFilters.purpose;

    const matchesLocation = appliedFilters.location === '' ? true : 
      location.toLowerCase().includes(appliedFilters.location.toLowerCase());

    return matchesSearch && matchesBHK && matchesFacing && matchesBudget && matchesPurpose && matchesLocation;
  });

  return (
    <>
      <Navbar />
      <div className="houseall-category-container">
        <div className="houseall-header-container">
          <h1 className="houseall-main-title">House Rent & Sale</h1>
        </div>

        <HouseFilter 
          filters={filters} 
          onFilterChange={handleFilterChange}
          onApplyFilters={handleApplyFilters}
        />

        <div className="houseall-card-container">
          {filteredData.length === 0 ? (
            <p className="houseall-no-results">No properties found matching your criteria</p>
          ) : (
            filteredData.map((house) => {
              const productId = house._id;

              return (
                <div key={productId} className={`houseall-card ${favourites.includes(productId) ? 'favourite' : ''}`} onClick={() => handleCardClick(productId)}>
                  <div className="houseall-card-content">
                    <div className="houseall-header">
                      <h3>{house.bedrooms} BHK</h3>
                      <p className="houseall-price" style={{ color: "green" }}>₹{house.price.toLocaleString()}</p>
                    </div>
                    <Carousel
                      showThumbs={false}
                      infiniteLoop
                      autoPlay
                      stopOnHover
                      dynamicHeight
                      className="houseall-carousel"
                    >
                      {house.photos.map((photo, idx) => (
                        <div key={idx}>
                          <img src={`${config.apiURL}/${photo}`} alt={`House ${house.adTitle}`} />
                        </div>
                      ))}
                    </Carousel>

                    <div className="houseall-like-container">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToFavourites(productId);
                        }}
                        className="houseall-favourite-button"
                      >
                        {favourites.includes(productId) ? (
                          <FaHeart className="houseall-favourite-icon filled" />
                        ) : (
                          <FaRegHeart className="houseall-favourite-icon" />
                        )}
                      </button>
                      <span className="houseall-like-count">{likeCounts[productId] || 0} Likes</span>
                    </div>

                    <div className="houseall-details">
                      <p><strong>Title:</strong> {house.adTitle}</p>
                      <p><strong>Project:</strong> {house.projectName}</p>
                      <p><strong>Purpose:</strong> {house.purpose}</p>
                      <p><strong>Facing:</strong> {house.facing}</p>
                      <p><strong>Location:</strong> {house.location}</p>
                      <p><strong>Circle:</strong> {house.stateName}, {house.districtName}</p>
                    </div>
                    <div className="houseall-card-buttons">
                      <button onClick={(e) => {
                        e.stopPropagation();
                        handleViewDetailsClick(productId);
                      }} className="houseall-view-details-button">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={handleSnackbarClose}
          message="You need to log in to add favourites!"
          sx={{
            '& .MuiSnackbarContent-root': {
              backgroundColor: '#f44336', 
              color: '#fff', 
              borderRadius: '8px', 
              padding: '11px',
              fontSize: '0.8rem', 
              boxShadow: '0 2px 10px rgba(0,0,0,0.2)', 
            },
          }}
        />
      </div>
      <Footer />
    </>
  );
};

export default CategoryHouseall;
