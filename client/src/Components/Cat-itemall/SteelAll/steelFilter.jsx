import React, { useState, useRef, useEffect } from 'react';
import './steelFilter.css'; 
import { FaFilter, FaTimes } from 'react-icons/fa';

const SteelFilter = ({ brands, types, categories, filters, handleFilterChange, applyFilters, closeDropdown }) => {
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
        className={`steel-filternav-filter-icon ${isDropdownOpen ? 'active' : ''}`} 
        onClick={toggleDropdown}
      >
        {isDropdownOpen ? <FaTimes /> : <FaFilter />}
      </div>

      {isDropdownOpen && (
        <div className="steel-filternav-dropdown active" ref={dropdownRef}>
          <div className="steel-filternav-filter-grid">
            {/* Brand Filter */}
            <div className="steel-filternav-filter-column">
              <h4>Brand</h4>
              {brands.map((brand) => (
                <label key={brand}>
                  {brand}
                  <input
                    type="checkbox"
                    checked={filters.brands.includes(brand)}
                    onChange={() => handleFilterChange('brands', brand)}
                  />
                </label>
              ))}
            </div>

            {/* Type Filter */}
            <div className="steel-filternav-filter-column">
              <h4>Type</h4>
              {types.map((type) => (
                <label key={type}>
                  {type}
                  <input
                    type="checkbox"
                    checked={filters.types.includes(type)}
                    onChange={() => handleFilterChange('types', type)}
                  />
                </label>
              ))}
            </div>

            {/* Category Filter */}
            <div className="steel-filternav-filter-column">
              <h4>Category</h4>
              {categories.map((category) => (
                <label key={category}>
                  {category}
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(category)}
                    onChange={() => handleFilterChange('categories', category)}
                  />
                </label>
              ))}
            </div>

            {/* Price Range Filter */}
            <div className="steel-filternav-filter-column">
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
          </div>

          <button className="steel-filternav-apply-button" onClick={handleApplyFilters}>
            Apply
          </button>
        </div>
      )}
    </div>
  );
};

export default SteelFilter;
