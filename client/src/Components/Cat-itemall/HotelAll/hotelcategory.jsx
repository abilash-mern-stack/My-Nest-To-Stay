// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { FaHeart, FaRegHeart } from 'react-icons/fa';
// import { Snackbar } from '@mui/material';
// import { Carousel } from 'react-responsive-carousel';
// import Footer from '../../Footer/Footer';
// import Navbar from '../../Navbar/Navbar';
// // import HouseFilter from './HouseFilter';
// import config from '../../../config';  // Make sure to set up your config correctly
// import './hotelall.css'

// const HotelCategory = () => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [favourites, setFavourites] = useState([]);
//   const [likeCounts, setLikeCounts] = useState({});
//   const [searchQuery, setSearchQuery] = useState('');
//   const [filters, setFilters] = useState({
//     roomType: '',
//     foodOption: '',
//     minPrice: '',
//     maxPrice: '',
//     location: '',
//   });
//   const [snackbarOpen, setSnackbarOpen] = useState(false);

//   const navigate = useNavigate();
//   const hotelRoute = `${config.apiURL}/hotelRoute/hotels`;

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(hotelRoute);
//         setData(response.data);

//         const counts = await Promise.all(
//           response.data.map((hotel) =>
//             axios.get(`${config.apiURL}/favourites/count/${hotel._id}`)
//           )
//         );

//         const likeCountMap = counts.reduce((acc, curr, index) => {
//           acc[response.data[index]._id] = curr.data.count;
//           return acc;
//         }, {});

//         setLikeCounts(likeCountMap);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     const fetchFavourites = async () => {
//       const userId = getUserId();
//       try {
//         const response = await axios.get(
//           `${config.apiURL}/favourites/all/${userId}`
//         );
//         setFavourites(response.data);
//       } catch (err) {
//         console.error('Error fetching favourites:', err);
//       }
//     };

//     fetchData();
//     fetchFavourites();
//   }, []);

//   const getUserId = () => {
//     return localStorage.getItem('userId');
//   };

//   const handleCardClick = (productId) => {
//     navigate(`/hotelview/${productId}`);
//   };

//   const handleSnackbarClose = () => {
//     setSnackbarOpen(false);
//   };

//   const handleSearch = (e) => {
//     if (e.key === 'Enter' || e.type === 'click') {
//       setSearchQuery(e.target.value);
//     }
//   };

//   const handleFilterChange = (name, value) => {
//     setFilters((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleAddToFavourites = async (hotelId) => {
//     const userId = getUserId();
//     const productId = hotelId;

//     if (!userId) {
//       setSnackbarOpen(true);
//       setTimeout(() => {
//         navigate('/Login');
//       }, 1500);
//       return;
//     }

//     try {
//       if (favourites.includes(productId)) {
//         await axios.delete(`${config.apiURL}/favourites/remove`, {
//           params: { userId, productId },
//         });
//         setFavourites((prevFavourites) =>
//           prevFavourites.filter((id) => id !== productId)
//         );
//       } else {
//         await axios.post(`${config.apiURL}/favourites/add`, { userId, productId });
//         setFavourites((prevFavourites) => [...prevFavourites, productId]);
//       }

//       const { data: countData } = await axios.get(
//         `${config.apiURL}/favourites/count/${productId}`
//       );
//       setLikeCounts((prevCounts) => ({
//         ...prevCounts,
//         [productId]: countData.count,
//       }));
//     } catch (err) {
//       console.error('Error updating favourites:', err);
//     }
//   };

//   if (loading) return <p>Loading...</p>;
//   if (error) return <p>Error: {error}</p>;

//   const filteredData = data.filter((hotel) => {
//     const { hotelName, roomType, location, pricePerNight, foodOption } = hotel;
//     const query = searchQuery.toLowerCase();
//     const queryNumber = parseFloat(searchQuery);
//     const isNumericQuery = !isNaN(queryNumber) && searchQuery.trim() !== '';

//     const matchesSearch =
//       (hotelName && hotelName.toLowerCase().includes(query)) ||
//       (roomType && roomType.toLowerCase().includes(query)) ||
//       (location && location.toLowerCase().includes(query)) ||
//       (isNumericQuery && pricePerNight >= queryNumber);

//     const matchesRoomType = filters.roomType
//       ? roomType === filters.roomType
//       : true;

//     const matchesFoodOption = filters.foodOption
//       ? foodOption === filters.foodOption
//       : true;

//     const matchesPrice =
//       (filters.minPrice ? pricePerNight >= filters.minPrice : true) &&
//       (filters.maxPrice ? pricePerNight <= filters.maxPrice : true);

//     const matchesLocation = filters.location
//       ? location.toLowerCase().includes(filters.location.toLowerCase())
//       : true;

//     return (
//       matchesSearch &&
//       matchesRoomType &&
//       matchesFoodOption &&
//       matchesPrice &&
//       matchesLocation
//     );
//   });

//   return (
//     <>
//       <Navbar />
//       <div className="hotel-category-container">
//         <div className="hotel-header-container">
//           <h2>Hotel Rent & Booking</h2>
//         </div>

//         {/* <HouseFilter filters={filters} onFilterChange={handleFilterChange} /> */}

//         <div className="hotel-search-container">
//           <input
//             type="text"
//             placeholder="Search by title, location, price..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             onKeyDown={handleSearch}
//             className="hotel-search-input"
//           />
//           <button onClick={handleSearch} className="hotel-search-button">
//             Search
//           </button>
//         </div>

//         <div className="hotel-card-container">
//           {filteredData.length === 0 && searchQuery && (
//             <p>No items matched for "{searchQuery}"</p>
//           )}
//           {filteredData.map((hotel) => {
//             const productId = hotel._id;

//             return (
//               <div
//                 key={productId}
//                 className={`hotel-card ${favourites.includes(productId) ? 'favourite' : ''}`}
//                 onClick={() => handleCardClick(productId)}
//               >
//                 <div className="hotel-card-content">
//                   <div className="hotel-header">
//                     <h3>{hotel.roomType}</h3>
//                     <p className="hotel-price" style={{ color: 'green' }}>
//                       {hotel.pricePerNight} RS / Night
//                     </p>
//                   </div>
//                   <Carousel
//                     showThumbs={false}
//                     infiniteLoop
//                     autoPlay
//                     stopOnHover
//                     dynamicHeight
//                     className="hotel-carousel"
//                   >
//                     {hotel.photos.map((photo, idx) => (
//                       <div key={idx}>
//                         <img
//                           src={`${config.apiURL}/${photo}`}
//                           alt={`Hotel ${hotel.hotelName}`}
//                         />
//                       </div>
//                     ))}
//                   </Carousel>

//                   <div className="hotel-like-container">
//                     <button
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleAddToFavourites(productId);
//                       }}
//                       className="hotel-favourite-button"
//                     >
//                       {favourites.includes(productId) ? (
//                         <FaHeart className="hotel-favourite-icon filled" />
//                       ) : (
//                         <FaRegHeart className="hotel-favourite-icon" />
//                       )}
//                     </button>
//                     <span className="hotel-like-count">
//                       {likeCounts[productId] || 0} Likes
//                     </span>
//                   </div>

//                   <div className="hotel-details">
//                     <p>
//                       <strong>Hotel Name:</strong> {hotel.hotelName}
//                     </p>
//                     <p>
//                       <strong>Location:</strong> {hotel.location}
//                     </p>
//                     <p>
//                       <strong>Food Option:</strong> {hotel.foodOption}
//                     </p>
//                     <p>
//                       <strong>Description:</strong> {hotel.description}
//                     </p>
//                   </div>

//                   <div className="hotel-card-buttons">
//                     <button
//                       onClick={() => handleCardClick(productId)}
//                       className="hotel-view-details-button"
//                     >
//                       View Details
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         <Snackbar
//           open={snackbarOpen}
//           autoHideDuration={3000}
//           onClose={handleSnackbarClose}
//           message="You need to log in to add favourites!"
//           sx={{
//             '& .MuiSnackbarContent-root': {
//               backgroundColor: '#f44336',
//               color: '#fff',
//               borderRadius: '8px',
//               padding: '11px',
//               fontSize: '0.8rem',
//               boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
//             },
//           }}
//         />
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default HotelCategory;



















import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { Snackbar } from '@mui/material';
import { Carousel } from 'react-responsive-carousel';
import Footer from '../../Footer/Footer';
import Navbar from '../../Navbar/Navbar';
import config from '../../../config';  // Make sure to set up your config correctly
import './hotelall.css';

const HotelCategory = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favourites, setFavourites] = useState([]);
  const [likeCounts, setLikeCounts] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    roomType: '',
    foodOption: '',
    minPrice: '',
    maxPrice: '',
    location: '',
  });
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const navigate = useNavigate();
  const hotelRoute = `${config.apiURL}/hotelRoute/hotels`;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(hotelRoute);
        setData(response.data);

        const counts = await Promise.all(
          response.data.map((hotel) =>
            axios.get(`${config.apiURL}/favourites/count/${hotel._id}`)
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
    navigate(`/hotelview/${productId}`);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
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

  const handleAddToFavourites = async (hotelId) => {
    const userId = getUserId();
    const productId = hotelId;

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
          params: { userId, productId },
        });
        setFavourites((prevFavourites) =>
          prevFavourites.filter((id) => id !== productId)
        );
      } else {
        await axios.post(`${config.apiURL}/favourites/add`, { userId, productId });
        setFavourites((prevFavourites) => [...prevFavourites, productId]);
      }

      const { data: countData } = await axios.get(
        `${config.apiURL}/favourites/count/${productId}`
      );
      setLikeCounts((prevCounts) => ({
        ...prevCounts,
        [productId]: countData.count,
      }));
    } catch (err) {
      console.error('Error updating favourites:', err);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const filteredData = data.filter((hotel) => {
    const { hotelName, roomType, location, pricePerNight, foodOption } = hotel;
    const query = searchQuery.toLowerCase();
    const queryNumber = parseFloat(searchQuery);
    const isNumericQuery = !isNaN(queryNumber) && searchQuery.trim() !== '';

    const matchesSearch =
      (hotelName && hotelName.toLowerCase().includes(query)) ||
      (roomType && roomType.toLowerCase().includes(query)) ||
      (location && location.toLowerCase().includes(query)) ||
      (isNumericQuery && pricePerNight >= queryNumber);

    const matchesRoomType = filters.roomType
      ? roomType === filters.roomType
      : true;

    const matchesFoodOption = filters.foodOption
      ? foodOption === filters.foodOption
      : true;

    const matchesPrice =
      (filters.minPrice ? pricePerNight >= filters.minPrice : true) &&
      (filters.maxPrice ? pricePerNight <= filters.maxPrice : true);

    const matchesLocation = filters.location
      ? location.toLowerCase().includes(filters.location.toLowerCase())
      : true;

    return (
      matchesSearch &&
      matchesRoomType &&
      matchesFoodOption &&
      matchesPrice &&
      matchesLocation
    );
  });

  return (
    <>
      <Navbar />
      <div className="hotel-category-container">
        <div className="hotel-header-container">
          <h2>Hotel Rent & Booking</h2>
        </div>

        <div className="hotel-search-container">
          <input
            type="text"
            placeholder="Search by title, location, price..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
            className="hotel-search-input"
          />
          <button onClick={handleSearch} className="hotel-search-button">
            Search
          </button>
        </div>

        <div className="hotel-card-container">
          {filteredData.length === 0 && searchQuery && (
            <p>No items matched for "{searchQuery}"</p>
          )}
          {filteredData.map((hotel) => {
            const productId = hotel._id;

            return (
              <div
                key={productId}
                className={`hotel-card ${favourites.includes(productId) ? 'favourite' : ''}`}
                onClick={() => handleCardClick(productId)}
              >
                <div className="hotel-card-content">
                  <div className="hotel-header">
                    <h3>{hotel.roomType}</h3>
                    <p className="hotel-price" style={{ color: 'green' }}>
                      {hotel.pricePerNight} RS / Night
                    </p>
                  </div>
                  <Carousel
                    showThumbs={false}
                    infiniteLoop
                    autoPlay
                    stopOnHover
                    dynamicHeight
                    className="hotel-carousel"
                  >
                    {hotel.photos.map((photo, idx) => (
                      <div key={idx}>
                        <img
                          src={`${config.apiURL}/${photo}`}
                          alt={`Hotel ${hotel.hotelName}`}
                        />
                      </div>
                    ))}
                  </Carousel>

                  <div className="hotel-like-container">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToFavourites(productId);
                      }}
                      className="hotel-favourite-button"
                    >
                      {favourites.includes(productId) ? (
                        <FaHeart className="hotel-favourite-icon filled" />
                      ) : (
                        <FaRegHeart className="hotel-favourite-icon" />
                      )}
                    </button>
                    <span className="hotel-like-count">
                      {likeCounts[productId] || 0} Likes
                    </span>
                  </div>

                  <div className="hotel-details">
                    <p>
                      <strong>Hotel Name:</strong> {hotel.hotelName}
                    </p>
                    <p>
                      <strong>Location:</strong> {hotel.location}
                    </p>
                    <p>
                      <strong>Food Option:</strong> {hotel.foodOption}
                    </p>
                    <p>
                      <strong>Description:</strong> {hotel.description}
                    </p>
                  </div>

                  <div className="hotel-card-buttons">
                    <button
                      onClick={() => handleCardClick(productId)}
                      className="hotel-view-details-button"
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
          autoHideDuration={3000}
          onClose={handleSnackbarClose}
          message="You need to log in to add favourites!"
          sx={{
            '& .MuiSnackbarContent-root': {
              backgroundColor: '#f44336',
              color: '#fff',
              borderRadius: '8px',
              padding: '11px',
            },
          }}
        />
      </div>

      <Footer />
    </>
  );
};

export default HotelCategory;
