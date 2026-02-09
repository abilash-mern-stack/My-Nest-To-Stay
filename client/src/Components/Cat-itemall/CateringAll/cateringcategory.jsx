import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Carousel } from 'react-responsive-carousel';
import { Snackbar } from '@mui/material';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import config from '../../../config';
import Navbar from '../../Navbar/Navbar';
import Footer from '../../Footer/Footer';
import './cateringall.css';
import CateringFilter from './cateringFilter';

const CategoryCateringall = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favourites, setFavourites] = useState([]);
  const [likeCounts, setLikeCounts] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [selectedMeals, setSelectedMeals] = useState([]);
  const [minPeople, setMinPeople] = useState('');
  const [maxPeople, setMaxPeople] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const navigate = useNavigate();

  const cateringRoute = `${config.apiURL}/cateringRoute/catering`;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(cateringRoute);
        setData(response.data);
        const counts = await Promise.all(response.data.map(catering =>
          axios.get(`${config.apiURL}/favourites/count/${catering._id}`)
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
  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const handleCardClick = (cateringId) => {
    navigate(`/cateringview/${cateringId}`);
  };

  const handleViewDetailsClick = (cateringId) => {
    navigate(`/cateringview/${cateringId}`);
  };

  
  const handleAddToFavourites = async (cateringId) => {
    const userId = getUserId();
    const productId = cateringId;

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

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const handleMealChange = (meal) => {
    setSelectedMeals(prevMeals =>
      prevMeals.includes(meal) ? prevMeals.filter(m => m !== meal) : [...prevMeals, meal]
    );
  };

  // Handle filter updates for Number of People
  const handlePeopleChange = (type, value) => {
    if (type === 'min') {
      setMinPeople(value);
    } else {
      setMaxPeople(value);
    }
  };

  // Handle filter updates for Price
  const handlePriceChange = (type, value) => {
    if (type === 'min') {
      setMinPrice(value);
    } else {
      setMaxPrice(value);
    }
  };

  const filteredData = data.filter(catering => {
    const query = searchQuery.toLowerCase();

    const matchesMeals = selectedMeals.length === 0 || selectedMeals.includes(catering.meals);
    
    const people = catering.numberOfPeople;
    const matchesPeople = (!minPeople || people >= Number(minPeople)) && (!maxPeople || people <= Number(maxPeople));

    const price = catering.price;
    const matchesPrice = (!minPrice || price >= Number(minPrice)) && (!maxPrice || price <= Number(maxPrice));

    return matchesMeals && matchesPeople && matchesPrice;
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <Navbar />
      <div className="cateringall-content">
        <div className="cateringall-header-container">
          <h2>Catering Services</h2>
        </div>

        <div className="cateringall-main-container">
          {/* Filter Section */}
          <div className="cateringall-filter-container">
            <CateringFilter
              selectedMeals={selectedMeals}
              handleMealChange={handleMealChange}
              minPeople={minPeople}
              maxPeople={maxPeople}
              handlePeopleChange={handlePeopleChange}
              minPrice={minPrice}
              maxPrice={maxPrice}
              handlePriceChange={handlePriceChange}
            />
          </div>

          {/* Right Container for Search and Cards */}
          <div className="cateringall-right-container">

            {/* Cards Container */}
            <div className="cateringall-card-container">
              {filteredData.length === 0 && searchQuery && (
                <p>No items matched for "{searchQuery}"</p>
              )}
              {filteredData.map((catering) => {
                const productId = catering._id;

                return (
                  <div key={productId} className={`cateringall-card ${favourites.includes(productId) ? 'favourite' : ''}`} onClick={() => handleCardClick(productId)}>
                    <div className="cateringall-card-content">
                      <div className="cateringall-header">
                        <h3>{catering.meals}</h3>
                        <p className="cateringall-price" style={{ color: 'green' }}>
                          {catering.price} RS
                        </p>
                      </div>
                      <Carousel
                        showThumbs={false}
                        infiniteLoop
                        autoPlay
                        stopOnHover
                        dynamicHeight
                        className="cateringall-carousel"
                      >
                        {catering.images.map((photo, idx) => (
                          <div key={idx}>
                            <img src={`${config.apiURL}/${photo}`} alt={`Catering ${catering.name}`} />
                          </div>
                        ))}
                      </Carousel>

                      {/* Like Button and Count */}
                      <div className="cateringall-like-container">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToFavourites(productId);
                          }}
                          className="cateringall-favourite-button"
                        >
                          {favourites.includes(productId) ? (
                            <FaHeart className="cateringall-favourite-icon filled" />
                          ) : (
                            <FaRegHeart className="cateringall-favourite-icon" />
                          )}
                        </button>
                        <span className="cateringall-like-count">{likeCounts[productId] || 0} Likes</span>
                      </div>
                      <h6>{catering.name}</h6>
                      <p><strong>Menu:</strong> {catering.menuCatalogues}</p>
                      <p><strong>Number of People:</strong> {catering.numberOfPeople}</p>
                      <p><strong>City:</strong> {catering.city}</p>
                      <p><strong>Location:</strong>{catering.district},{catering.state}</p>

                      {/* View Details Button */}
                      <div className="cateringall-card-buttons">
                        <button onClick={() => handleCardClick(productId)} className="cateringall-view-details-button">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Snackbar for login prompt */}
        <Snackbar
          open={snackbarOpen}
          onClose={handleSnackbarClose}
          message="You need to log in to add to favourites."
          autoHideDuration={2000}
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

export default CategoryCateringall;