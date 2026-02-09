import React from 'react';
import './HouseFilter.css';

const HouseFilter = ({ filters, onFilterChange, onApplyFilters }) => {
  return (
    <div className="house-filter-navbar">
      <form className="house-filter-form">
        <div className="house-filter-grid">
          {/* Filters Container */}
          <div className="house-filter-inputs">
            {/* BHK Filter */}
            <div className="house-filter-column">
              <label>BHK</label>
              <select
                className="house-filter-select"
                value={filters.bhk}
                onChange={(e) => onFilterChange('bhk', e.target.value)}
              >
                <option value="">All</option>
                <option value="1">1 BHK</option>
                <option value="2">2 BHK</option>
                <option value="3">3 BHK</option>
                <option value="4">4 BHK</option>
                <option value="4+">4+ BHK</option>
              </select>
            </div>

            {/* Facing Filter */}
            <div className="house-filter-column">
              <label>Facing</label>
              <select
                className="house-filter-select"
                value={filters.facing}
                onChange={(e) => onFilterChange('facing', e.target.value)}
              >
                <option value="">All</option>
                <option value="East">East</option>
                <option value="West">West</option>
                <option value="North">North</option>
                <option value="South">South</option>
              </select>
            </div>

            {/* Purpose Filter */}
            <div className="house-filter-column">
              <label>Purpose</label>
              <select
                className="house-filter-select"
                value={filters.purpose}
                onChange={(e) => onFilterChange('purpose', e.target.value)}
              >
                <option value="">All</option>
                <option value="Sale">Sale</option>
                <option value="Rent/Lease">Rent/Lease</option>
              </select>
            </div>

            {/* Budget Range */}
            <div className="house-filter-column">
              <label>Budget Range</label>
              <div className="house-filter-budget">
                <input
                  type="number"
                  className="house-filter-input"
                  placeholder="Min"
                  value={filters.minBudget}
                  onChange={(e) => onFilterChange('minBudget', e.target.value)}
                />
                <input
                  type="number"
                  className="house-filter-input"
                  placeholder="Max"
                  value={filters.maxBudget}
                  onChange={(e) => onFilterChange('maxBudget', e.target.value)}
                />
              </div>
            </div>

            {/* Location */}
            <div className="house-filter-column">
              <label>Location</label>
              <input
                type="text"
                className="house-filter-input"
                placeholder="Search location"
                value={filters.location}
                onChange={(e) => onFilterChange('location', e.target.value)}
              />
            </div>
          </div>

          {/* Apply Button */}
          <div className="house-filter-action">
            <button
              type="button"
              className="house-filter-apply-button"
              onClick={onApplyFilters}
            >
              Apply
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default HouseFilter;