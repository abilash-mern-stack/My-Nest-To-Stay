import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import config from "../../../config";
import Navbar from "../../Navbar/Navbar";
import Footer from "../../Footer/Footer";
import PipeWireFilter from "./PipeWireFilter"; // Import the filter component
import './pipewireall.css';

const CategoryPipeWireall = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favourites, setFavourites] = useState([]);
  const [likeCounts, setLikeCounts] = useState({});
  const [filters, setFilters] = useState({
    selectedCategory: "",
    brands: [],
    minPrice: "",
    maxPrice: "",
  });
  const navigate = useNavigate();

  const pipeWireRoute = `${config.apiURL}/pipeWiresRoute/pipewires`;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(pipeWireRoute);
        setData(response.data);
        const counts = await Promise.all(response.data.map(item =>
          axios.get(`${config.apiURL}/favourites/count/${item._id}`)
        ));
        const likeCountMap = counts.reduce((acc, curr, index) => {
          acc[response.data[index]._id] = curr.data.count;
          return acc;
        }, {});
        setLikeCounts(likeCountMap);
      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const applyFilters = ({ selectedCategory, brands, minPrice, maxPrice }) => {
    setFilters({
      selectedCategory,
      brands,
      minPrice,
      maxPrice,
    });
  };

  const filteredData = data.filter(item => {
    const matchesCategory = filters.selectedCategory ? item.Type === filters.selectedCategory : true;
    const matchesBrand = filters.brands.length > 0 ? filters.brands.includes(item.pipeBrand || item.wireBrand) : true;
    const matchesPrice = (
      (filters.minPrice ? item.price >= filters.minPrice : true) &&
      (filters.maxPrice ? item.price <= filters.maxPrice : true)
    );

    return matchesCategory && matchesBrand && matchesPrice;
  });

  const handleAddToFavourites = async (itemId) => {
    const userId = getUserId();
    const productId = itemId;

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

  const handleCardClick = (itemId) => {
    navigate(`/pipe&wireview/${itemId}`);
  };

  return (
    <>
      <Navbar />
      <div className="pipewireall-category-container">
        <div className="pipewireall-header-container">
          <h2>Pipe & Wire Products</h2>
        </div>

        {/* Search and Filter Section */}
        <div className="pipewireall-search-container">
          <PipeWireFilter data={data} applyFilters={applyFilters} />
        </div>

        <div className="pipewireall-card-container">
          {loading ? (
            <p>Loading...</p>
          ) : filteredData.length === 0 ? (
            <p style={{ textAlign: "center" }}>No products found for the selected filters.</p>
          ) : (
            filteredData.map((item) => {
              const itemId = item._id;

              return (
                <div
                  key={itemId}
                  className={`pipewireall-card ${favourites.includes(itemId) ? "favourite" : ""}`}
                  onClick={() => handleCardClick(itemId)}
                >
                  <div className="pipewireall-card-content">
                    {/* Product Header Section */}
                    <div className="pipewireall-header">
                      <h3>{item.Type}</h3>
                      <p className="pipewireall-price" style={{ color: "green" }}>
                        {item.price} RS
                      </p>
                    </div>

                    {/* Product Images Carousel */}
                    <Carousel
                      showThumbs={false}
                      infiniteLoop
                      autoPlay
                      stopOnHover
                      dynamicHeight
                      className="pipewireall-carousel"
                    >
                      {item.images.map((photo, idx) => (
                        <div key={idx}>
                          <img
                            src={`${config.apiURL}/${photo}`}
                            alt={`${item.Type} ${item.name}`}
                          />
                        </div>
                      ))}
                    </Carousel>

                    {/* Like Button Section */}
                    <div className="pipewireall-like-container">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToFavourites(itemId);
                        }}
                        className="pipewireall-favourite-button"
                      >
                        {favourites.includes(itemId) ? (
                          <FaHeart className="pipewireall-favourite-icon filled" />
                        ) : (
                          <FaRegHeart className="pipewireall-favourite-icon" />
                        )}
                      </button>
                      <span className="pipewireall-like-count">
                        {likeCounts[itemId] || 0} Likes
                      </span>
                    </div>

                    {/* Product Details */}
                    {item.Type === "Pipes" ? (
                      <>
                        <h4>{item.pipeBrand}</h4>
                        <p>
                          <strong>Seller Name:</strong> {item.name}
                        </p>
                        <p>
                          <strong>Pipe Type:</strong> {item.pipeType}
                        </p>
                        <p>
                          <strong>Diameter:</strong> {item.pipeDiameter}
                        </p>
                        <p>
                          <strong>Length:</strong> {item.pipeLength}
                        </p>
                        <p>
                          <strong>Quantity:</strong> {item.quantity}
                        </p>
                        <p><strong>City:</strong> {item.city}</p>
                        <p><strong>Location:</strong>{item.district},{item.state}</p>
                      </>
                    ) : (
                      <>
                        <h4>{item.wireBrand}</h4>
                        <p>
                          <strong>Seller Name:</strong> {item.name}
                        </p>
                        <p>
                          <strong>Wire Type:</strong> {item.wireType}
                        </p>
                        <p>
                          <strong>Diameter:</strong> {item.wireDiameter}
                        </p>
                        <p>
                          <strong>Length:</strong> {item.wireLength}
                        </p>
                        <p>
                          <strong>Quantity:</strong> {item.quantity}
                        </p>
                        <p><strong>City:</strong> {item.city}</p>
                        <p><strong>Location:</strong>{item.district},{item.state}</p>
                      </>
                    )}

                    {/* View Details Button */}
                    <div className="pipewireall-card-buttons">
                      <button
                        onClick={() => handleCardClick(itemId)}
                        className="pipewireall-view-details-button"
                      >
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

export default CategoryPipeWireall;
