import React, { useState, useEffect , useRef} from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { FaHeart, FaRegHeart, FaFilter, FaTimes } from 'react-icons/fa';
import config from "../../../config";
import './engineerall.css';
import Navbar from '../../Navbar/Navbar';
import Footer from '../../Footer/Footer';
import { Snackbar } from '@mui/material';

const EngineerFilter = ({ filters, onFilterChange, applyFilters }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleApplyFilters = () => {
    applyFilters(filters);
    setIsDropdownOpen(false);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    onFilterChange(name, value);
  };

  return (
    <div>
      <div 
        className={`engineer-filternav-filter-icon ${isDropdownOpen ? 'active' : ''}`} 
        onClick={toggleDropdown}
      >
        {isDropdownOpen ? <FaTimes /> : <FaFilter />}
      </div>

      {isDropdownOpen && (
        <div className="engineer-filternav-dropdown active" ref={dropdownRef}>
          <div className="engineer-filternav-filter-grid">
            <div className="engineer-filternav-filter-column">
              <h4>Profession</h4>
              <select
                name="profession"
                value={filters.profession}
                onChange={handleFilterChange}
                className="engineer-filternav-select"
              >
                <option value="">All</option>
                <option value="Civil Engineer">Civil Engineer</option>
                <option value="Structural Engineer">Structural Engineer</option>
                <option value="Construction Engineer">Construction Engineer</option>
                <option value="Site Engineer">Site Engineer</option>
              </select>
            </div>

            <div className="engineer-filternav-filter-column">
              <h4>Experience</h4>
              <select
                name="experience"
                value={filters.experience}
                onChange={handleFilterChange}
                className="engineer-filternav-select"
              >
                <option value="">All</option>
                <option value="0-2">0-2 years</option>
                <option value="2-5">2-5 years</option>
                <option value="5-10">5-10 years</option>
                <option value="10+">10+ years</option>
              </select>
            </div>

            <div className="engineer-filternav-filter-column">
              <h4>Location</h4>
              <input
                type="text"
                name="location"
                placeholder="Location"
                value={filters.location}
                onChange={handleFilterChange}
                className="engineer-filternav-input"
              />
            </div>

            <div className="engineer-filternav-filter-column">
              <h4>Construction Type</h4>
              <select
                name="constructionType"
                value={filters.constructionType}
                onChange={handleFilterChange}
                className="engineer-filternav-select"
              >
                <option value="">All</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Industrial">Industrial</option>
                <option value="Infrastructure">Infrastructure</option>
              </select>
            </div>
          </div>

          <button className="engineer-filternav-apply-button" onClick={handleApplyFilters}>
            Apply
          </button>
        </div>
      )}
    </div>
  );
};

const CategoryEngineerall = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favourites, setFavourites] = useState([]);
  const [likeCounts, setLikeCounts] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    profession: '',
    experience: '',
    location: '',
    constructionType: '',
  });
  const navigate = useNavigate();
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const engineerRoute = `${config.apiURL}/civil/getall`;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(engineerRoute);
        setData(response.data.engineers);
        const counts = await Promise.all(response.data.engineers.map(engineer =>
          axios.get(`${config.apiURL}/favourites/count/${engineer._id}`)
        ));
        const likeCountMap = counts.reduce((acc, curr, index) => {
          acc[response.data.engineers[index]._id] = curr.data.count;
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

  const handleCardClick = (engineerId) => {
    navigate(`/engineerview/${engineerId}`);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const handleViewDetailsClick = (engineerId) => {
    navigate(`/engineerview/${engineerId}`);
  };

  const handleAddToFavourites = async (engineerId) => {
    const userId = getUserId();
    const productId = engineerId;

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

  const applyFilters = (filters) => {
    // Filters are already applied in the filteredData calculation
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const filteredData = data.filter(engineer => {
    const { Name, profession, experience, location, constructionType } = engineer;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      (Name && Name.toLowerCase().includes(query)) ||
      (profession && profession.toLowerCase().includes(query)) ||
      (location && location.toLowerCase().includes(query));

    const matchesProfession = filters.profession ? profession === filters.profession : true;
    const matchesExperience = filters.experience ? {
      '0-2': experience >= 0 && experience <= 2,
      '2-5': experience > 2 && experience <= 5,
      '5-10': experience > 5 && experience <= 10,
      '10+': experience > 10
    }[filters.experience] : true;
    const matchesLocation = filters.location ? location.toLowerCase().includes(filters.location.toLowerCase()) : true;
    const matchesConstructionType = filters.constructionType ? 
      constructionType.includes(filters.constructionType) : true;

    return matchesSearch && matchesProfession && matchesExperience && matchesLocation && matchesConstructionType;
  });

  return (
    <>
      <Navbar />
      <div className="engineerall-category-container">
        <div className="engineerall-header-container">
          <h2>Civil Engineers</h2>
        </div>

        <EngineerFilter 
          filters={filters} 
          onFilterChange={handleFilterChange} 
          applyFilters={applyFilters} 
        />

        <div className="engineerall-search-container">
          <input
            type="text"
            placeholder="Search by name, profession, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
            className="engineerall-search-input"
          />
          <button onClick={handleSearch} className="engineerall-search-button">
            Search
          </button>
        </div>

        <div className="engineerall-card-container">
          {filteredData.length === 0 && searchQuery && (
            <p>No engineers matched for "{searchQuery}"</p>
          )}
          {filteredData.map((engineer) => {
            const engineerId = engineer._id;

            return (
              <div key={engineerId} className={`engineerall-card ${favourites.includes(engineerId) ? 'favourite' : ''}`} onClick={() => handleCardClick(engineerId)}>
                <div className="engineerall-card-content">
                  <div className="engineerall-header">
                    <h3>{engineer.Name}</h3>
                    <p className="engineerall-profession">{engineer.profession}</p>
                  </div>
                  
                  {engineer.previousWorks && engineer.previousWorks.length > 0 && (
                    <Carousel
                      showThumbs={false}
                      infiniteLoop
                      autoPlay
                      stopOnHover
                      dynamicHeight
                      className="engineerall-carousel"
                    >
                      {engineer.previousWorks.map((photo, idx) => (
                        <div key={idx}>
                          <img src={`${config.apiURL}${photo}`} alt={`Engineer ${engineer.Name}`} />
                        </div>
                      ))}
                    </Carousel>
                  )}

                  <div className="engineerall-like-container">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToFavourites(engineerId);
                      }}
                      className="engineerall-favourite-button"
                    >
                      {favourites.includes(engineerId) ? (
                        <FaHeart className="engineerall-favourite-icon filled" />
                      ) : (
                        <FaRegHeart className="engineerall-favourite-icon" />
                      )}
                    </button>
                    <span className="engineerall-like-count">{likeCounts[engineerId] || 0} Likes</span>
                  </div>

                  <div className="engineerall-details">
                    <p><strong>Experience:</strong> {engineer.experience} years</p>
                    <p><strong>Location:</strong> {engineer.location}</p>
                    <p><strong>Construction Types:</strong> {engineer.constructionType.join(', ')}</p>
                    <p><strong>Services:</strong> {engineer.servicesProvided.join(', ')}</p>
                  </div>
                  <div className="engineerall-card-buttons">
                    <button onClick={(e) => {
                      e.stopPropagation();
                      handleViewDetailsClick(engineerId);
                    }} className="engineerall-view-details-button">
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

export default CategoryEngineerall;