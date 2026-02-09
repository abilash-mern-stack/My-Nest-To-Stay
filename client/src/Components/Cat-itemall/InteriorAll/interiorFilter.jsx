import React, { useState, useEffect, useRef } from 'react';
import './interiorFilter.css';  
import { FaFilter, FaTimes } from 'react-icons/fa';

const InteriorFilter = ({ filters, handleFilterChange, applyFilters, productTypes, closeDropdown }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleApplyFilters = () => {
    applyFilters(filters);
    setIsDropdownOpen(false); 
    closeDropdown();  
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

  return (
    <div>
      <div 
        className={`interior-filternav-filter-icon ${isDropdownOpen ? 'active' : ''}`} 
        onClick={toggleDropdown}
      >
        {isDropdownOpen ? <FaTimes /> : <FaFilter />}
      </div>

      {isDropdownOpen && (
        <div className="interior-filternav-dropdown active" ref={dropdownRef}>
          <div className="interior-filternav-filter-grid">
            <div className="interior-filternav-filter-column">
              <h4>Price Range</h4>
              <label>
                Min Price:
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                />
              </label>
              <label>
                Max Price:
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                />
              </label>
            </div>

            {/* <div className="interior-filternav-filter-column">
              <h4>Search</h4>
              <label>
                Product Name:
                <input
                  type="text"
                  value={filters.searchQuery}
                  onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
                />
              </label>
            </div> */}

            <div className="interior-filternav-filter-column">
              <h4>Category</h4>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
              >
                <option value="">All Categories</option>
                {productTypes.map((type, idx) => (
                  <option key={idx} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          <button className="apply-button" onClick={handleApplyFilters}>
            Apply
          </button>
        </div>
      )}
    </div>
  );
};

export default InteriorFilter;
