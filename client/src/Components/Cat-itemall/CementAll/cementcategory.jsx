import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import config from "../../../config";
import Navbar from "../../Navbar/Navbar";
import Footer from "../../Footer/Footer";
import CementFilter from "./cementFilter"; 
import './cementall.css'; 
import { Snackbar } from '@mui/material';

const CategoryCementall = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favourites, setFavourites] = useState([]);
  const [likeCounts, setLikeCounts] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    brands: [],
    types: [],
    minQuantity: '',
  });

  const cementRoute = `${config.apiURL}/cementRoutes/cement`;

  const navigate = useNavigate();

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(cementRoute);
        setData(response.data);

        const counts = await Promise.all(response.data.map(cement =>
          axios.get(`${config.apiURL}/favourites/count/${cement._id}`)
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

    // Fetch favourites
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

  // Get user ID
  const getUserId = () => {
    return localStorage.getItem('userId');
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  // Handle view details
  const handleCardClick = (cementId) => {
    navigate(`/cementview/${cementId}`);
  };

  // Handle favourites
  const handleAddToFavourites = async (cementId) => {
    const userId = getUserId();
    if (!userId) {
      setSnackbarOpen(true);
      setTimeout(() => {
        navigate('/Login'); 
      }, 1500);
      return; 
    }
    
    try {
      if (favourites.includes(cementId)) {
        await axios.delete(`${config.apiURL}/favourites/remove`, {
          params: { userId, productId: cementId }
        });
        setFavourites(prevFavourites => prevFavourites.filter(id => id !== cementId));
      } else {
        await axios.post(`${config.apiURL}/favourites/add`, { userId, productId: cementId });
        setFavourites(prevFavourites => [...prevFavourites, cementId]);
      }
      const { data: countData } = await axios.get(`${config.apiURL}/favourites/count/${cementId}`);
      setLikeCounts(prevCounts => ({
        ...prevCounts,
        [cementId]: countData.count
      }));
    } catch (err) {
      console.error('Error updating favourites:', err);
    }
  };

  // Handle search
  const handleSearch = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      setSearchQuery(e.target.value);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  // Handle filter change
  const handleFilterChange = (filterType, value) => {
    setFilters(prevFilters => {
      const newFilters = { ...prevFilters };

      if (filterType === 'brands') {
        if (newFilters.brands.includes(value)) {
          newFilters.brands = newFilters.brands.filter(brand => brand !== value);
        } else {
          newFilters.brands.push(value);
        }
      } else if (filterType === 'types') {
        if (newFilters.types.includes(value)) {
          newFilters.types = newFilters.types.filter(type => type !== value);
        } else {
          newFilters.types.push(value);
        }
      } else {
        newFilters[filterType] = value;
      }
      
      return newFilters;
    });
  };

  const filteredData = data.filter(cement => {
    const { brand, name, cementType, price, quantity } = cement;
    const query = searchQuery.toLowerCase();
    const isNumericQuery = !isNaN(parseFloat(searchQuery)) && searchQuery.trim() !== '';

    const meetsPriceRange = (
      (filters.minPrice === '' || price >= parseFloat(filters.minPrice)) &&
      (filters.maxPrice === '' || price <= parseFloat(filters.maxPrice))
    );

    const meetsBrandFilter = filters.brands.length === 0 || filters.brands.includes(brand);
    const meetsTypeFilter = filters.types.length === 0 || filters.types.includes(cementType);
    const meetsQuantityFilter = filters.minQuantity === '' || quantity >= parseFloat(filters.minQuantity);

    return (
      meetsPriceRange &&
      meetsBrandFilter &&
      meetsTypeFilter &&
      meetsQuantityFilter &&
      (
        (brand && brand.toLowerCase().includes(query)) ||
        (name && name.toLowerCase().includes(query)) ||
        (cementType && cementType.toLowerCase().includes(query)) ||
        (isNumericQuery && price >= parseFloat(searchQuery))
      )
    );
  });

  return (
    <>
      <Navbar />
      <div className="cementall-content">
      <div className="cementall-header-container">
          <h2>Cement Products</h2>
        </div>
        <div className="cementall-main-container">
          <div className={`cementall-filter-container`}>
            <CementFilter
              brands={[...new Set(data.map(cement => cement.brand))]}
              types={[...new Set(data.map(cement => cement.cementType))]}
              filters={filters}
              handleFilterChange={handleFilterChange}
            />
          </div>

          <div className="cementall-right-container">

            <div className="cementall-card-container">
              {filteredData.length === 0 && searchQuery && (
                <p>No items matched for "{searchQuery}"</p>
              )}
              {filteredData.map((cement) => {
                const cementId = cement._id; 
                return (
                  <div key={cementId} className={`cementall-card ${favourites.includes(cementId) ? 'favourite' : ''}`} onClick={() => handleCardClick(cementId)}>
                    <div className="cementall-card-content">
                      <div className="cementall-header">
                        <h3>{cement.quantity} KG</h3>
                        <p className="cementall-price" style={{ color: "green" }}>{cement.price} RS</p>
                      </div>
                      <Carousel
                        showThumbs={false}
                        infiniteLoop
                        autoPlay
                        stopOnHover
                        dynamicHeight
                        className="cementall-carousel"
                      >
                        {cement.images.map((photo, idx) => (
                          <div key={idx}>
                            <img src={`${config.apiURL}/${photo}`} alt={`Cement ${cement.name}`} />
                          </div>
                        ))}
                      </Carousel>

                    <div className="cementall-like-container">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToFavourites(cementId);
                        }}
                        className="cementall-favourite-button"
                      >
                        {favourites.includes(cementId) ? (
                          <FaHeart className="cementall-favourite-icon filled" />
                        ) : (
                          <FaRegHeart className="cementall-favourite-icon" />
                        )}
                      </button>
                      <span className="cementall-like-count">{likeCounts[cementId] || 0} Likes</span>
                    </div>
                    <h6>{cement.brand}</h6>
                    <p><strong>Seller Name:</strong> {cement.name}</p>
                    <p><strong>Type:</strong> {cement.cementType}</p>
                    <p><strong>City:</strong> {cement.city}</p>
                    <p><strong>Location:</strong>{cement.district},{cement.state}</p>

                    <button onClick={() => handleCardClick(cementId)} className="cementall-view-details-button">
                        View Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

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

export default CategoryCementall;