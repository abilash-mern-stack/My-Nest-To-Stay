import React, { useState, useEffect, useRef } from 'react';
import { FaFilter, FaTimes } from 'react-icons/fa';
import { Button } from '@mui/material';
import { Checkbox, FormControlLabel, FormGroup } from '@mui/material';
import './cateringFilter.css';

const CateringFilter = ({
  selectedMeals,
  handleMealChange,
  minPeople,
  maxPeople,
  handlePeopleChange,
  minPrice,
  maxPrice,
  handlePriceChange,
  applyFilters,
  closeDropdown
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleApplyFilters = () => {
    applyFilters({ minPeople, maxPeople, minPrice, maxPrice, selectedMeals });
    setIsDropdownOpen(false);
    closeDropdown();
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsDropdownOpen(false);
    }
  };

  const handleClearFilters = () => {
    handleMealChange([]);
    handlePeopleChange('min', 0);
    handlePeopleChange('max', 100);
    handlePriceChange('min', 0);
    handlePriceChange('max', 10000);
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      {/* Toggle Icon (Only on screens < 600px) */}
      <div className="catering-filter-toggle-container">
        <FaFilter
          onClick={toggleDropdown}
          className="catering-filter-toggle-icon"
          style={{ display: isDropdownOpen ? 'none' : 'inline', color: 'blue' }}
        />
        <FaTimes
          onClick={toggleDropdown}
          className="catering-close-toggle-icon"
          style={{ display: isDropdownOpen ? 'inline' : 'none', color: 'red' }}
        />
      </div>

      {/* Sidebar */}
      <div className={`catering-filters-sidebar ${isDropdownOpen ? 'catering-active' : ''}`} ref={dropdownRef}>
        <div className="catering-filter-header-container">
          <span className="catering-filter-heading">Filters</span>
          {/* <Button className="catering-clear-all-filter" onClick={handleClearFilters}>
            CLEAR ALL
          </Button> */}
        </div>

        <hr />

        <div className="catering-active-filters-container">
          {/* Active Filters Section */}
          {selectedMeals.length > 0 && (
            <div className="catering-active-filter-section">
              {selectedMeals.map((meal) => (
                <div className="catering-active-filter-item" key={meal}>
                  <span>{meal}</span>
                  <FaTimes onClick={() => handleMealChange(meal)} className="catering-close-icon" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Meals Filter */}
        <div className="catering-filternav-filter-section">
          <h1 className="catering-filter-type-heading">Meals</h1>
          <FormGroup>
            {['Break-Fast', 'Lunch', 'Snacks', 'Dinner'].map((meal) => (
              <FormControlLabel
                key={meal}
                control={
                  <Checkbox
                    checked={selectedMeals.includes(meal)}
                    onChange={() => handleMealChange(meal)}
                  />
                }
                label={meal}
              />
            ))}
          </FormGroup>
        </div>

        {/* People Filter (Range Slider) */}
        <div className="catering-filternav-filter-section">
          <h1 className="catering-filter-type-heading">Number of People</h1>
          <label>
            <span>Min: {minPeople}</span>
            <input
              type="range"
              min="0"
              max="100"
              value={minPeople}
              onChange={(e) => handlePeopleChange('min', e.target.value)}
              className="catering-range-slider"
            />
          </label>
          <label>
            <span>Max: {maxPeople}</span>
            <input
              type="range"
              min="0"
              max="100"
              value={maxPeople}
              onChange={(e) => handlePeopleChange('max', e.target.value)}
              className="catering-range-slider"
            />
          </label>
        </div>

        {/* Price Filter (Range Slider) */}
        <div className="catering-filternav-filter-section">
          <h1 className="catering-filter-type-heading">Price Range</h1>
          <label>
            <span>Min Price: ${minPrice}</span>
            <input
              type="range"
              min="0"
              max="10000"
              value={minPrice}
              onChange={(e) => handlePriceChange('min', e.target.value)}
              className="catering-range-slider"
            />
          </label>
          <label>
            <span>Max Price: ${maxPrice}</span>
            <input
              type="range"
              min="0"
              max="10000"
              value={maxPrice}
              onChange={(e) => handlePriceChange('max', e.target.value)}
              className="catering-range-slider"
            />
          </label>
        </div>
      </div>

      {isDropdownOpen && <div className="catering-overlay" onClick={toggleDropdown}></div>}
    </>
  );
};

export default CateringFilter;
