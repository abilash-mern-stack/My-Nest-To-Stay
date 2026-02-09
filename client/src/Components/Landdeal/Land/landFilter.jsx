import React from 'react';
import './landFilter.css';

const LandFilter = ({ filters, onFilterChange, applyFilters }) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      applyFilters();
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onFilterChange(name, value);
  };

  const handleRangeChange = (field, key, value) => {
    onFilterChange(field, {
      ...filters[field],
      [key]: value === '' ? '' : Number(value)
    });
  };

  return (
    <div className="house-filter-navbar">
      <div className="house-filter-grid">
        {/* Facing Filter */}
        <div className="house-filter-column">
          <label>Facing</label>
          <select
            name="facing"
            value={filters.facing}
            onChange={handleInputChange}
            className="house-filter-select"
          >
            <option value="">All</option>
            <option value="north">North</option>
            <option value="south">South</option>
            <option value="east">East</option>
            <option value="west">West</option>
          </select>
        </div>

        {/* Budget Filter */}
        <div className="house-filter-column">
          <label>Budget (₹)</label>
          <div className="house-filter-budget">
            <input
              type="number"
              placeholder="Min"
              value={filters.budget.min}
              onChange={(e) => handleRangeChange('budget', 'min', e.target.value)}
              onKeyPress={handleKeyPress}
              className="house-filter-input"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.budget.max}
              onChange={(e) => handleRangeChange('budget', 'max', e.target.value)}
              onKeyPress={handleKeyPress}
              className="house-filter-input"
            />
          </div>
        </div>

        {/* Listed By Filter */}
        <div className="house-filter-column">
          <label>Listed By</label>
          <select
            name="listedBy"
            value={filters.listedBy}
            onChange={handleInputChange}
            className="house-filter-select"
          >
            <option value="">All</option>
            <option value="owner">Owner</option>
            <option value="dealer">Dealer</option>
          </select>
        </div>

        {/* Area Filter */}
        <div className="house-filter-column">
          <label>Area (sq ft)</label>
          <div className="house-filter-budget">
            <input
              type="number"
              placeholder="Min"
              value={filters.squareFeet.min}
              onChange={(e) => handleRangeChange('squareFeet', 'min', e.target.value)}
              onKeyPress={handleKeyPress}
              className="house-filter-input"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.squareFeet.max}
              onChange={(e) => handleRangeChange('squareFeet', 'max', e.target.value)}
              onKeyPress={handleKeyPress}
              className="house-filter-input"
            />
          </div>
        </div>

        {/* Search Button */}
        <div className="house-filter-column house-filter-action">
          <button 
            className="house-filter-apply-button" 
            onClick={applyFilters}
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandFilter;