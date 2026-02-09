import React, { useState, useEffect, useRef } from 'react';
import './woodFilter.css';
import { FaFilter, FaTimes } from 'react-icons/fa';

const WoodFilter = ({ filters, setFilters, applyFilters, closeDropdown, woodData }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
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
        className={`wood-filternav-filter-icon ${isDropdownOpen ? 'active' : ''}`} 
        onClick={toggleDropdown}
      >
        {isDropdownOpen ? <FaTimes /> : <FaFilter />}
      </div>

      {isDropdownOpen && (
        <div className="wood-filternav-dropdown active" ref={dropdownRef}>
          <div className="wood-filternav-filter-grid">
            <div className="wood-filternav-filter-column">
              <h4>Wood Type</h4>
              <select
                name="woodType"
                value={filters.woodType || ''}
                onChange={handleFilterChange}
                className="wood-filternav-select"
              >
                <option value="">All</option>
                {woodData.map((wood, index) => (
                  <option key={index} value={wood.wood}>
                    {wood.wood}
                  </option>
                ))}
              </select>
            </div>

            <div className="wood-filternav-filter-column">
              <h4>Min Price</h4>
              <input
                type="number"
                id="minPrice"
                name="minPrice"
                placeholder="Min price"
                value={filters.minPrice || ''}
                onChange={handleFilterChange}
              />
            </div>

            <div className="wood-filternav-filter-column">
              <h4>Max Price</h4>
              <input
                type="number"
                id="maxPrice"
                name="maxPrice"
                placeholder="Max price"
                value={filters.maxPrice || ''}
                onChange={handleFilterChange}
              />
            </div>

            <div className="wood-filternav-filter-column">
              <h4>Thickness</h4>
              <input
                type="text"
                id="thickness"
                name="thickness"
                placeholder="Enter thickness"
                value={filters.thickness || ''}
                onChange={handleFilterChange}
              />
            </div>
          </div>

          <button className="wood-filternav-apply-button" onClick={handleApplyFilters}>
            Apply 
          </button>
        </div>
      )}
    </div>
  );
};

export default WoodFilter;
