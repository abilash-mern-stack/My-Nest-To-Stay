import React, { useState, useEffect, useRef } from 'react';
import './pgHostelFilter.css'; 
import { FaFilter, FaTimes } from 'react-icons/fa';

const PGHostelFilter = ({
  roomSharing,
  setRoomSharing,
  foodFacility,
  setFoodFacility,
  location,
  setLocation,
  hostelType,
  setHostelType,
  acRoom,
  setAcRoom,
  minBudget,
  maxBudget,
  setMinBudget,
  setMaxBudget
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Toggle the dropdown visibility
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // Close dropdown when clicking outside
  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsDropdownOpen(false);
    }
  };

  // Apply filters and close the dropdown
  const handleApplyFilters = () => {
    // Apply your filters logic here (e.g., filter the hostels based on the selected options)
    setIsDropdownOpen(false);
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
        className={`pg-filternav-filter-icon ${isDropdownOpen ? 'active' : ''}`}
        onClick={toggleDropdown}
      >
        {isDropdownOpen ? <FaTimes /> : <FaFilter />}
      </div>

      {isDropdownOpen && (
        <div className="pg-filternav-dropdown active" ref={dropdownRef}>
          <div className="pg-filternav-filter-grid">
            <div className="pg-filternav-filter-column">
              <h4>Room Sharing</h4>
              <select value={roomSharing} onChange={(e) => setRoomSharing(e.target.value)}>
                <option value="">All</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6+">6+</option>
              </select>
            </div>

            <div className="pg-filternav-filter-column">
              <h4>Food Facility</h4>
              <select value={foodFacility} onChange={(e) => setFoodFacility(e.target.value)}>
                <option value="">All</option>
                <option value="With Food">With Food</option>
                <option value="Without Food">Without Food</option>
              </select>
            </div>

            <div className="pg-filternav-filter-column">
              <h4>Location</h4>
              <input
                type="text"
                placeholder="Enter location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div className="pg-filternav-filter-column">
              <h4>Hostel Type</h4>
              <select value={hostelType} onChange={(e) => setHostelType(e.target.value)}>
                <option value="">All</option>
                <option value="Boys">Boys</option>
                <option value="Girls">Girls</option>
                <option value="Mixed">Mixed</option>
              </select>
            </div>

            <div className="pg-filternav-filter-column">
              <h4>AC Room</h4>
              <select value={acRoom} onChange={(e) => setAcRoom(e.target.value)}>
                <option value="">All</option>
                <option value="AC">AC</option>
                <option value="Non-AC">Non-AC</option>
              </select>
            </div>

            <div className="pg-filternav-filter-column">
              <h4>Budget</h4>
              <div className="pg-filternav-budget">
                <input
                  type="number"
                  placeholder="Min"
                  value={minBudget}
                  onChange={(e) => setMinBudget(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(e.target.value)}
                />
              </div>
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

export default PGHostelFilter;
