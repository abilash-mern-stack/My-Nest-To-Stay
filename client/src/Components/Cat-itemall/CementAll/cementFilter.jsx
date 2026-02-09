import React, { useState } from 'react';
import { Button } from '@mui/material';
import './cementFilter.css';
import { FaFilter, FaTimes } from 'react-icons/fa';

const CementFilter = ({ brands, types, filters, handleFilterChange }) => {
  const [showFilter, setShowFilter] = useState(false);

  // Define default filters
  const defaultFilters = {
    brands: [],
    types: [],
    minPrice: 0,
    maxPrice: 10000,
    minQuantity: 1,
  };

  const handleClearFilters = () => {
    handleFilterChange('clear', defaultFilters);
  };

  const handleRemoveFilter = (filterType, value = null) => {
    handleFilterChange(filterType, value, true);
  };

  const uniqueTypes = [...new Set(types.map(type => type.toLowerCase()))];

  const handleTypeChange = (type) => {
    const normalizedType = type.toLowerCase();

    if (filters.types.some(t => t.toLowerCase() === normalizedType)) {
      handleFilterChange('types', type, true); 
    } else {
      handleFilterChange('types', type); 
    }
  };

  const toggleFilterSidebar = () => {
    setShowFilter(prevState => !prevState);
  };

  return (
    <>
      <div className="cement-filter-toggle-container">
        <FaFilter
          onClick={toggleFilterSidebar}
          className="cement-filter-toggle-icon"
          style={{ display: showFilter ? 'none' : 'inline', color: 'blue' }}
        />
        <FaTimes
          onClick={toggleFilterSidebar}
          className="cement-close-toggle-icon"
          style={{ display: showFilter ? 'inline' : 'none', color: 'red' }}
        />
      </div>
      <div className={`cement-filters-sidebar ${showFilter ? 'active' : ''}`}>
        <div className="cement-filter-header-container">
          <span className="cement-filter-heading">Filters</span>
          {/* <Button className="cement-clear-all-filter" onClick={handleClearFilters}>CLEAR ALL</Button> */}
        </div>

        <hr />
        <div className="cement-active-filters-container">
          {filters.brands.length > 0 && (
            <div className="cement-active-filter-section">
              {filters.brands.map((brand) => (
                <div className="cement-active-filter-item" key={brand}>
                  <span>{brand}</span>
                  <FaTimes onClick={() => handleRemoveFilter('brands', brand)} className="cement-close-icon" />
                </div>
              ))}
            </div>
          )}
          {filters.types.length > 0 && (
            <div className="cement-active-filter-section">
              {filters.types.map((type) => (
                <div className="cement-active-filter-item" key={type}>
                  <span>{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                  <FaTimes onClick={() => handleRemoveFilter('types', type)} className="cement-close-icon" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="cement-filternav-filter-section">
          <h1 className="cement-filter-type-heading">Brand</h1>
          <div className="cement-filter-options-container">
            {brands.map((brand) => (
              <div className="cement-checkbox-item" key={brand}>
                <label htmlFor={brand}>{brand}</label>
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => handleFilterChange('brands', brand)}
                  id={brand}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="cement-filternav-filter-section">
          <h1 className="cement-filter-type-heading">Type</h1>
          <div className="cement-filter-options-container">
            {uniqueTypes.map((type) => (
              <div className="cement-checkbox-item" key={type}>
                <label htmlFor={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</label>
                <input
                  type="checkbox"
                  checked={filters.types.some(t => t.toLowerCase() === type)}
                  onChange={() => handleTypeChange(type)}
                  id={type}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="cement-filternav-filter-section">
          <h1 className="cement-filter-type-heading">Price Range</h1>
          <div className="cement-price-range-container">
            <label>
              Min Price: ${filters.minPrice}
              <input
                type="range"
                min="0"
                max="10000"
                step="20"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                className="cement-price-range-slider"
              />
            </label>
            <label>
              Max Price: ${filters.maxPrice}
              <input
                type="range"
                min="0"
                max="10000"
                step="20"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                className="cement-price-range-slider"
              />
            </label>
          </div>
        </div>

        {/* Quantity */}
        <div className="cement-filternav-filter-section">
          <h1 className="cement-filter-type-heading">Quantity</h1>
          <label>
            Min Quantity: {filters.minQuantity}
            <input
              type="range"
              min="1"
              max="100"
              step="1"
              value={filters.minQuantity}
              onChange={(e) => handleFilterChange('minQuantity', e.target.value)}
              className="cement-quantity-range-slider"
            />
          </label>
        </div>
        {showFilter && <div className="cement-overlay" onClick={toggleFilterSidebar}></div>}
      </div>
    </>
  );
};

export default CementFilter;
