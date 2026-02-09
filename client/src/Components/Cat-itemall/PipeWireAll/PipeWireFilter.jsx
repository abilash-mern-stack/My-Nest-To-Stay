import React, { useState, useEffect, useRef } from "react";
import { FaFilter, FaTimes } from "react-icons/fa";
import './pipewireFilter.css';

const PipeWireFilter = ({ data, applyFilters }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [brands, setBrands] = useState([]);
  const [filteredBrands, setFilteredBrands] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const dropdownRef = useRef(null);

  useEffect(() => {
    const uniqueBrands = Array.from(new Set(data.filter(item => 
      item.Type === selectedCategory).map(item => item.pipeBrand || item.wireBrand)));
    setFilteredBrands(uniqueBrands);
  }, [data, selectedCategory]);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const handleApplyFilters = () => {
    applyFilters({ selectedCategory, brands, minPrice, maxPrice });
    setIsDropdownOpen(false);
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

  const handleSelectCategory = (event) => {
    const category = event.target.value;
    setSelectedCategory(category);
    setBrands([]);
  };

  const handleSelectBrand = (event) => {
    const { value, checked } = event.target;
    setBrands((prevBrands) =>
      checked ? [...prevBrands, value] : prevBrands.filter((brand) => brand !== value)
    );
  };

  useEffect(() => {
    applyFilters({ selectedCategory, brands, minPrice, maxPrice });
  }, [selectedCategory, brands, minPrice, maxPrice, applyFilters]);

  return (
    <div>
      <div 
        className={`pipewire-filternav-filter-icon ${isDropdownOpen ? 'active' : ''}`} 
        onClick={toggleDropdown}
      >
        {isDropdownOpen ? <FaTimes /> : <FaFilter />}
      </div>

      {isDropdownOpen && (
        <div className="pipewire-filternav-dropdown active" ref={dropdownRef}>
          <div className="pipewire-filternav-filter-grid">
            <div className="pipewire-filternav-filter-column">
              <h4>Category</h4>
              <select value={selectedCategory} onChange={handleSelectCategory}>
                <option value="">Select Category</option>
                <option value="Pipes">Pipes</option>
                <option value="Wires">Wires</option>
              </select>
            </div>

            <div className="pipewire-filternav-filter-column">
              <h4>Brand</h4>
              {filteredBrands.map((brand, index) => (
                <label key={index}>
                  <input
                    type="checkbox"
                    value={brand}
                    onChange={handleSelectBrand}
                    checked={brands.includes(brand)}
                  />
                  {brand}
                </label>
              ))}
            </div>

            <div className="pipewire-filternav-filter-column">
              <h4>Price Range</h4>
              <label>
                Min Price:
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
              </label>
              <label>
                Max Price:
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </label>
            </div>
          </div>
          <button className="pipewire-filternav-apply-button" onClick={handleApplyFilters}>
            Apply
          </button>
        </div>
      )}
    </div>
  );
};

export default PipeWireFilter;
