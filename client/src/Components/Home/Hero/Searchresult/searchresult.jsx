import React, { useEffect, useContext, useState } from 'react';
import { SearchContext } from '../context/searchcontext';
import { Box, Typography, Snackbar, Button, Chip, Paper, Autocomplete, TextField, Pagination } from '@mui/material';
import { Carousel } from 'react-responsive-carousel';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import FilterListIcon from '@mui/icons-material/FilterList';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import config from '../../../../config';
import './searchresult.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Searchresult = () => {
    const { searchValues } = useContext(SearchContext);
    const [items, setItems] = useState([]);
    const [filteredItems, setFilteredItems] = useState([]);
    const [favourites, setFavourites] = useState([]);
    const [likeCounts, setLikeCounts] = useState({});
    const [snackbarType, setSnackbarType] = useState('');
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    
    // Filter states
    const [priceRange, setPriceRange] = useState('all');
    const [bhkType, setBhkType] = useState('all');
    const [locationFilter, setLocationFilter] = useState(null);
    const [locationOptions, setLocationOptions] = useState([]);
    
    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(6);
    
    const navigate = useNavigate();

    const categories = [
        { name: 'Houses', endpoint: `${config.apiURL}/houseRoute/houses` },
    ];

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const promises = categories.map(category =>
                    fetch(category.endpoint).then(response => response.json())
                );

                const results = await Promise.all(promises);
                const allItems = results.flat();
                setItems(allItems);

                const counts = await Promise.all(allItems.map(item =>
                    axios.get(`${config.apiURL}/favourites/count/${item._id}`).catch(() => ({ data: { count: 0 } }))
                ));
                const likeCountMap = counts.reduce((acc, curr, index) => {
                    acc[allItems[index]._id] = curr.data.count || 0;
                    return acc;
                }, {});
                setLikeCounts(likeCountMap);
            } catch (error) {
                console.error('Error fetching items:', error);
            }
        };

        const fetchFavourites = async () => {
            const userId = localStorage.getItem('userId');
            if (!userId) return;
            
            try {
                const response = await axios.get(`${config.apiURL}/favourites/all/${userId}`);
                setFavourites(response.data || []);
            } catch (error) {
                console.error('Error fetching favourites:', error);
            }
        };

        fetchItems();
        fetchFavourites();
    }, []);

    // Apply all filters (EXCEPT location filter to get pre-filtered results)
    useEffect(() => {
        let filtered = [...items];

        if (searchValues.selectedCategory) {
            filtered = filtered.filter(item => 
                item.purpose === searchValues.selectedCategory
            );
        }

        if (searchValues.propertyType) {
            filtered = filtered.filter(item => 
                item.type === searchValues.propertyType
            );
        }

        if (searchValues.searchLocation) {
            const searchLower = searchValues.searchLocation.toLowerCase().trim();
            filtered = filtered.filter(item => {
                const addressFields = [
                    item.location,
                    item.cityName,
                    item.districtName,
                    item.stateName,
                ].filter(Boolean).map(addr => addr.toLowerCase().trim());
                
                return addressFields.some(address => address.includes(searchLower));
            });
        }

        if (priceRange !== 'all') {
            filtered = filtered.filter(item => {
                const price = parseInt(item.price) || 0;
                switch(priceRange) {
                    case 'low': return price < 5000000;
                    case 'medium': return price >= 5000000 && price < 10000000;
                    case 'high': return price >= 10000000 && price < 20000000;
                    case 'premium': return price >= 20000000;
                    default: return true;
                }
            });
        }

        if (bhkType !== 'all') {
            filtered = filtered.filter(item => {
                if (bhkType === '4') {
                    return parseInt(item.bedrooms) >= 4;
                }
                return item.bedrooms?.toString() === bhkType;
            });
        }

        // Extract unique locations from the FILTERED results (not all items)
        const uniqueLocations = [...new Set(filtered.map(item => item.location).filter(Boolean))];
        setLocationOptions(uniqueLocations.sort());

        // NOW apply location filter
        if (locationFilter) {
            filtered = filtered.filter(item => {
                return item.location === locationFilter;
            });
        }

        setFilteredItems(filtered);
        // Reset to first page when filters change
        setCurrentPage(1);
    }, [items, searchValues, priceRange, bhkType, locationFilter]);

    // Pagination logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

    const handlePageChange = (event, value) => {
        setCurrentPage(value);
        // Scroll to top when page changes
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSnackbarClose = () => {
        setSnackbarOpen(false);
    };

    const handleAddToFavourites = async (itemId) => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            setSnackbarMessage("You need to log in to add to favourites!");
            setSnackbarType('error');
            setSnackbarOpen(true);
            setTimeout(() => {
                navigate('/login');
            }, 2000);
            return;
        }

        try {
            if (favourites.includes(itemId)) {
                await axios.delete(`${config.apiURL}/favourites/remove`, { params: { userId, productId: itemId } });
                setFavourites(prevFavourites => prevFavourites.filter(id => id !== itemId));
                setSnackbarMessage("Removed from favourites");
                setSnackbarType('success');
            } else {
                await axios.post(`${config.apiURL}/favourites/add`, { userId, productId: itemId });
                setFavourites(prevFavourites => [...prevFavourites, itemId]);
                setSnackbarMessage("Added to favourites");
                setSnackbarType('success');
            }
            const { data: countData } = await axios.get(`${config.apiURL}/favourites/count/${itemId}`);
            setLikeCounts(prevCounts => ({ ...prevCounts, [itemId]: countData.count || 0 }));
            setSnackbarOpen(true);
        } catch (error) {
            console.error('Error updating favourites:', error);
            setSnackbarMessage("Error updating favourites");
            setSnackbarType('error');
            setSnackbarOpen(true);
        }
    };

    const handleViewDetails = (id) => {
        navigate(`/houseview/${id}`);
    };

    const clearAllFilters = () => {
        setPriceRange('all');
        setBhkType('all');
        setLocationFilter(null);
    };

    return (
        <Box className="searchresult-container">
            {/* Active Search Filters Display */}
            {(searchValues.selectedCategory || searchValues.propertyType || searchValues.searchLocation) && (
                <Paper 
                    elevation={1} 
                    sx={{ 
                        p: 2, 
                        mb: 2, 
                        borderRadius: 2,
                        backgroundColor: '#f8f9fa',
                        border: '1px solid #e0e0e0'
                    }}
                >
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#333', mb: 1 }}>
                        Active Search Filters:
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {searchValues.selectedCategory && (
                            <Chip 
                                label={`Category: ${searchValues.selectedCategory}`}
                                color="primary"
                                size="small"
                                sx={{ 
                                    backgroundColor: '#2c3e50',
                                    color: '#fff'
                                }}
                            />
                        )}
                        {searchValues.propertyType && (
                            <Chip 
                                label={`Type: ${searchValues.propertyType}`}
                                color="secondary"
                                size="small"
                                sx={{ 
                                    backgroundColor: '#1976d2',
                                    color: '#fff'
                                }}
                            />
                        )}
                        {searchValues.searchLocation && (
                            <Chip 
                                label={`Location: ${searchValues.searchLocation}`}
                                size="small"
                                sx={{ 
                                    backgroundColor: '#27ae60',
                                    color: '#fff'
                                }}
                            />
                        )}
                    </Box>
                </Paper>
            )}

            {/* Additional Filters */}
            <Paper 
                elevation={2} 
                sx={{ 
                    p: 2, 
                    mb: 3, 
                    borderRadius: 2,
                    backgroundColor: '#fff'
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <FilterListIcon sx={{ color: '#1976d2' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, color: '#333' }}>
                        Additional Filters
                    </Typography>
                    {(priceRange !== 'all' || bhkType !== 'all' || locationFilter) && (
                        <Button 
                            size="small" 
                            onClick={clearAllFilters}
                            sx={{ ml: 'auto', color: '#1976d2' }}
                        >
                            Clear Filters
                        </Button>
                    )}
                </Box>

                <Box sx={{ 
                    display: 'flex', 
                    gap: 3, 
                    flexWrap: 'wrap',
                    alignItems: 'flex-start'
                }}>
                    {/* Location Autocomplete Dropdown - Shows only filtered locations */}
                    <Box sx={{ minWidth: '280px' }}>
                        <Typography variant="caption" sx={{ fontWeight: 600, color: '#666', mb: 0.5, display: 'block' }}>
                            Filter by Location ({locationOptions.length} available)
                        </Typography>
                        <Autocomplete
                            size="small"
                            options={locationOptions}
                            value={locationFilter}
                            onChange={(event, newValue) => {
                                setLocationFilter(newValue);
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    placeholder="Select location"
                                    InputProps={{
                                        ...params.InputProps,
                                        startAdornment: (
                                            <>
                                                <LocationOnIcon sx={{ color: '#1976d2', fontSize: 20, ml: 1 }} />
                                                {params.InputProps.startAdornment}
                                            </>
                                        ),
                                    }}
                                />
                            )}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#1976d2',
                                    },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#1976d2',
                                    }
                                }
                            }}
                            noOptionsText="No locations available"
                        />
                    </Box>

                    {/* Price Range Filter */}
                    <Box>
                        <Typography variant="caption" sx={{ fontWeight: 600, color: '#666', mb: 0.5, display: 'block' }}>
                            Price Range
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                            {[
                                { value: 'all', label: 'All' },
                                { value: 'low', label: '< ₹50L' },
                                { value: 'medium', label: '₹50L - ₹1Cr' },
                                { value: 'high', label: '₹1Cr - ₹2Cr' },
                                { value: 'premium', label: '₹2Cr+' }
                            ].map(({ value, label }) => (
                                <Chip 
                                    key={value}
                                    label={label}
                                    onClick={() => setPriceRange(value)}
                                    color={priceRange === value ? 'primary' : 'default'}
                                    size="small"
                                    sx={{ 
                                        backgroundColor: priceRange === value ? '#1976d2' : '#f5f5f5',
                                        color: priceRange === value ? '#fff' : '#333',
                                        '&:hover': { 
                                            backgroundColor: priceRange === value ? '#1565c0' : '#e0e0e0',
                                            cursor: 'pointer'
                                        }
                                    }}
                                />
                            ))}
                        </Box>
                    </Box>

                    {/* BHK Filter */}
                    <Box>
                        <Typography variant="caption" sx={{ fontWeight: 600, color: '#666', mb: 0.5, display: 'block' }}>
                            BHK Type
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                            {[
                                { value: 'all', label: 'All' },
                                { value: '1', label: '1 BHK' },
                                { value: '2', label: '2 BHK' },
                                { value: '3', label: '3 BHK' },
                                { value: '4', label: '4+ BHK' }
                            ].map(({ value, label }) => (
                                <Chip 
                                    key={value}
                                    label={label}
                                    onClick={() => setBhkType(value)}
                                    color={bhkType === value ? 'primary' : 'default'}
                                    size="small"
                                    sx={{ 
                                        backgroundColor: bhkType === value ? '#1976d2' : '#f5f5f5',
                                        color: bhkType === value ? '#fff' : '#333',
                                        '&:hover': { 
                                            backgroundColor: bhkType === value ? '#1565c0' : '#e0e0e0',
                                            cursor: 'pointer'
                                        }
                                    }}
                                />
                            ))}
                        </Box>
                    </Box>
                </Box>
                {/* Results Count */}
                <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #eee' }}>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                        Found <strong>{filteredItems.length}</strong> properties
                        {filteredItems.length > 0 && (
                            <span> (Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredItems.length)} of {filteredItems.length})</span>
                        )}
                    </Typography>
                </Box>
            </Paper>

            {/* Results Grid */}
            {currentItems.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" sx={{ color: '#666', mb: 1 }}>
                        No properties found
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#999' }}>
                        Try adjusting your filters or search criteria
                    </Typography>
                </Box>
            ) : (
                <>
                    <div className="searchresult-card-grid">
                        {currentItems.map(item => (
                            <div key={item._id} className="searchresult-card">
                                {/* Card Header */}
                                <div style={{ 
                                    display: 'flex', 
                                    justifyContent: 'space-between', 
                                    alignItems: 'center', 
                                    padding: '12px',
                                    backgroundColor: '#f9f9f9',
                                    borderBottom: '1px solid #eee'
                                }}>
                                    <div>
                                        <Typography variant="h6" sx={{ fontSize: '16px', fontWeight: 600, color: '#333' }}>
                                            {item.bedrooms} BHK {item.type}
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: '#666' }}>
                                            {item.purpose}
                                        </Typography>
                                    </div>
                                    <div>
                                        <Typography variant="h6" sx={{ fontSize: '18px', fontWeight: 700, color: '#27ae60' }}>
                                            {item.formattedPrice || `₹${parseInt(item.price).toLocaleString('en-IN')}`}
                                        </Typography>
                                    </div>
                                </div>
                                {/* Image Carousel */}
                                <div className="searchresult-card-image-container">
                                    {(item.photos?.length > 0) ? (
                                        <Carousel
                                            showThumbs={false}
                                            infiniteLoop
                                            autoPlay
                                            stopOnHover
                                            showStatus={false}
                                            className="searchresult-carousel"
                                        >
                                            {item.photos.map((image, index) => (
                                                <div key={index}>
                                                    <img
                                                        src={`${config.apiURL}/${image}`}
                                                        alt={`${item.adTitle} ${index + 1}`}
                                                        className="searchresult-card-image"
                                                    />
                                                </div>
                                            ))}
                                        </Carousel>
                                    ) : (
                                        <div style={{ 
                                            height: '240px', 
                                            display: 'flex', 
                                            alignItems: 'center', 
                                            justifyContent: 'center',
                                            background: '#f0f0f0',
                                            color: '#999'
                                        }}>
                                            No Image Available
                                        </div>
                                    )}
                                </div>
                                {/* Favorite Button */}
                                <div className="searchresult-like-container">
                                    <button
                                        onClick={() => handleAddToFavourites(item._id)}
                                        className="heart-button"
                                    >
                                        {favourites.includes(item._id) ? (
                                            <FaHeart className="heart-icon filled" />
                                        ) : (
                                            <FaRegHeart className="heart-icon" />
                                        )}
                                    </button>
                                    <span className="like-count">{likeCounts[item._id] || 0} Likes</span>
                                </div>
                                {/* Property Details */}
                                <div className="searchresult-card-details">
                                    <Typography variant="h6" sx={{ fontSize: '15px', fontWeight: 600, mb: 1 }}>
                                        {item.adTitle || item.projectName}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#666', mb: 0.5 }}>
                                        📍 {item.location}, {item.cityName}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#666', mb: 0.5 }}>
                                        🏠 {item.bathrooms} Bathrooms • {item.furnishing}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#666' }}>
                                        🚗 {item.carParking} Parking • Floor {item.floorNo}/{item.totalFloors}
                                    </Typography>
                                </div>
                                {/* View Details Button */}
                                <button
                                    className="view-details-button"
                                    onClick={() => handleViewDetails(item._id)}
                                >
                                    View Details
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, mb: 2 }}>
                            <Pagination 
                                count={totalPages} 
                                page={currentPage} 
                                onChange={handlePageChange}
                                color="primary"
                                size="large"
                                showFirstButton 
                                showLastButton
                                sx={{
                                    '& .MuiPaginationItem-root': {
                                        fontSize: '1rem',
                                        '&.Mui-selected': {
                                            backgroundColor: '#1976d2',
                                            color: '#fff',
                                            '&:hover': {
                                                backgroundColor: '#1565c0',
                                            }
                                        }
                                    }
                                }}
                            />
                        </Box>
                    )}
                </>
            )}

            <Snackbar
                open={snackbarOpen}
                onClose={handleSnackbarClose}
                message={snackbarMessage}
                autoHideDuration={2000}
                sx={{
                    '& .MuiSnackbarContent-root': {
                        backgroundColor: snackbarType === 'success' ? '#4caf50' : '#f44336',
                        color: '#fff',
                        borderRadius: '8px',
                        padding: '11px',
                        fontSize: '0.8rem',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
                    },
                }}
            />
        </Box>
    );
};

export default Searchresult;