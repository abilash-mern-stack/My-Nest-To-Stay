import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Carousel } from 'react-responsive-carousel';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import config from '../../../config';
import Navbar from '../../Navbar/Navbar';
import Footer from '../../Footer/Footer';
import SandFilter from './SandFilter';  
import './sandall.css';
import { Snackbar } from '@mui/material';

const CategorySandall = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favourites, setFavourites] = useState([]);
  const [likeCounts, setLikeCounts] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    sandTypes: [],  
    minQuantity: '',
  });
  const navigate = useNavigate();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const sandRoute = `${config.apiURL}/sandRoute/sand`;

  const sandTypes = ['Artificial Sand', 'Fill Sand', 'M-Sand', 'Gravel'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(sandRoute);
        setData(response.data);

        const counts = await Promise.all(response.data.map(sand =>
          axios.get(`${config.apiURL}/favourites/count/${sand._id}`)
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

  const handleCardClick = (sandId) => {
    navigate(`/sandview/${sandId}`);
  };

  const handleViewDetailsClick = (sandId) => {
    navigate(`/sandview/${sandId}`);
  };

  const handleAddToFavourites = async (sandId) => {
    const userId = getUserId();
    const productId = sandId;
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

  const applyFilters = (newFilters) => {
    setFilters(newFilters);
  };

  const handleFilterChange = (type, value) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      if (type === 'sandTypes') {
        if (newFilters.sandTypes.includes(value)) {
          newFilters.sandTypes = newFilters.sandTypes.filter(item => item !== value);
        } else {
          newFilters.sandTypes.push(value);
        }
      } else {
        newFilters[type] = value;
      }
      return newFilters;
    });
  };

  const filteredData = data.filter(sand =>
    (filters.sandTypes.length === 0 || filters.sandTypes.includes(sand.sandType)) &&
    (filters.minPrice ? sand.price >= filters.minPrice : true) &&
    (filters.maxPrice ? sand.price <= filters.maxPrice : true) &&
    (filters.minQuantity ? sand.quantity >= filters.minQuantity : true)
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <Navbar />
      <div className="sandall-category-container">
        <div className="sandall-header-container">
          <h2>Sand Products</h2>
        </div>

        <SandFilter 
          sandTypes={sandTypes} 
          filters={filters}
          handleFilterChange={handleFilterChange}
          applyFilters={applyFilters}
          closeDropdown={() => {}}
        />

        <div className="sandall-search-container">
          <input
            type="text"
            placeholder="Search by sand type, seller, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="sandall-search-input"
          />
        </div>

        <div className="sandall-card-container">
          {filteredData.length === 0 ? (
            <p style={{ textAlign: "center" }}>No products found for "{searchQuery}".</p>
          ) : (
            filteredData.map((sand) => {
              const sandId = sand._id;

              return (
                <div key={sandId} className={`sandall-card ${favourites.includes(sandId) ? 'favourite' : ''}`} onClick={() => handleCardClick(sandId)}>
                  <div className="sandall-card-content">
                    <div className="sandall-header">
                      <h3>{sand.quantity}</h3>
                      <p className="sandall-price" style={{ color: "green" }}>{sand.price} RS</p>
                    </div>
                    <Carousel
                      showThumbs={false}
                      infiniteLoop
                      autoPlay
                      stopOnHover
                      dynamicHeight
                      className="sandall-carousel"
                    >
                      {sand.images.map((photo, idx) => (
                        <div key={idx}>
                          <img src={`${config.apiURL}/${photo}`} alt={`Sand ${sand.sandType}`} />
                        </div>
                      ))}
                    </Carousel>

                    <div className="sandall-like-container">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToFavourites(sandId);
                        }}
                        className="sandall-favourite-button"
                      >
                        {favourites.includes(sandId) ? (
                          <FaHeart className="sandall-favourite-icon filled" />
                        ) : (
                          <FaRegHeart className="sandall-favourite-icon" />
                        )}
                      </button>
                      <span className="sandall-like-count">{likeCounts[sandId] || 0} Likes</span>
                    </div>
                    <h6>{sand.sandType}</h6>
                    <p><strong>Seller Name:</strong> {sand.name}</p>
                    <p><strong>Description:</strong> {sand.description}</p>
                    <p><strong>City:</strong> {sand.city}</p>
                    <p><strong>Location:</strong>{sand.district},{sand.state}</p>

                    <div className="sandall-card-buttons">
                      <button onClick={() => handleViewDetailsClick(sandId)} className="sandall-view-details-button">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CategorySandall;
