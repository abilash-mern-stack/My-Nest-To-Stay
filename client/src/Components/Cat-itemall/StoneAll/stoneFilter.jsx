import React, { useState, useEffect, useRef } from 'react';
import './stoneFilter.css'; 
import { FaFilter, FaTimes } from 'react-icons/fa';

const StoneFilter = ({ data, filters, setFilters, closeDropdown }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [filteredCategories, setFilteredCategories] = useState([]); 
  const [filteredTypes, setFilteredTypes] = useState([]); 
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
    const categories = [...new Set(data.map(stone => stone.stoneCategory))];
    setFilteredCategories(categories);

    const types = [...new Set(data.map(stone => stone.stoneType))];
    setFilteredTypes(types);
    
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [data]);

  const handleFilterChange = (e, filterType) => {
    const value = e.target.value;
    setFilters(prevFilters => ({
      ...prevFilters,
      [filterType]: value
    }));
  };

  return (
    <div>
      <div 
        className={`stone-filternav-filter-icon ${isDropdownOpen ? 'active' : ''}`} 
        onClick={toggleDropdown}
      >
        {isDropdownOpen ? <FaTimes /> : <FaFilter />}
      </div>

      {isDropdownOpen && (
        <div className="stone-filternav-dropdown active" ref={dropdownRef}>
          <div className="stone-filternav-filter-grid">

            <div className="stone-filternav-filter-column">
              <h4>Category</h4>
              <select
                value={filters.selectedCategory || ''}
                onChange={(e) => handleFilterChange(e, 'selectedCategory')}
              >
                <option value="">All Categories</option>
                {filteredCategories.map((category, index) => (
                  <option key={index} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            <div className="stone-filternav-filter-column">
              <h4>Type</h4>
              <select
                value={filters.selectedType || ''}
                onChange={(e) => handleFilterChange(e, 'selectedType')}
              >
                <option value="">All Types</option>
                {filteredTypes.map((type, index) => (
                  <option key={index} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="stone-filternav-filter-column">
              <h4>Price Range</h4>
              <label>
                Min Price:
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange(e, 'minPrice')}
                  placeholder="Min"
                />
              </label>
              <label>
                Max Price:
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange(e, 'maxPrice')}
                  placeholder="Max"
                />
              </label>
            </div>
          </div>

          <button 
            className="stone-filternav-apply-button" 
            onClick={handleApplyFilters}
          >
            Apply Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default StoneFilter;
