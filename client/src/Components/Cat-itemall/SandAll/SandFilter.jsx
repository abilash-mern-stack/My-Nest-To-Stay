import React, { useState, useEffect, useRef } from 'react';
import './sandFilter.css';
import { FaFilter, FaTimes } from 'react-icons/fa';

const SandFilter = ({ sandTypes, filters, handleFilterChange, applyFilters, closeDropdown }) => {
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
        className={`sand-filternav-filter-icon ${isDropdownOpen ? 'active' : ''}`}
        onClick={toggleDropdown}
      >
        {isDropdownOpen ? <FaTimes /> : <FaFilter />}
      </div>

      {isDropdownOpen && (
        <div className="sand-filternav-dropdown active" ref={dropdownRef}>
          <div className="sand-filternav-filter-grid">
            <div className="sand-filternav-filter-column">
              <h4>Sand Type</h4>
              {sandTypes.map((type) => (
                <label key={type}>
                  <span>{type}</span>
                  <input
                    type="checkbox"
                    checked={filters.sandTypes.includes(type)}
                    onChange={() => handleFilterChange('sandTypes', type)}
                  />
                </label>
              ))}
            </div>

            <div className="sand-filternav-filter-column">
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

            <div className="sand-filternav-filter-column">
              <h4>Quantity</h4>
              <label>
                Min Quantity:
                <input
                  type="number"
                  value={filters.minQuantity}
                  onChange={(e) => handleFilterChange('minQuantity', e.target.value)}
                />
              </label>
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

export default SandFilter;
