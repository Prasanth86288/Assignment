// src/components/FilterPanel.js
import React, { useState } from "react";
import "../styles/shop.css";

const FilterPanel = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    customizable: false,
    idealFor: "All",
    occasion: "All",
    work: "All",
    fabric: "All",
  });

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    const updatedFilters = {
      ...filters,
      [name]: type === "checkbox" ? checked : value,
    };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  return (
    <aside className="filter-panel">
      <h3 className="filter-title">FILTER</h3>

      <div className="filter-item">
        <label>
          <input
            type="checkbox"
            name="customizable"
            checked={filters.customizable}
            onChange={handleChange}
          />
          Customizable
        </label>
      </div>

      <div className="filter-item">
        <label>Ideal For</label>
        <select
          name="idealFor"
          value={filters.idealFor}
          onChange={handleChange}
        >
          <option>All</option>
          <option>Men</option>
          <option>Women</option>
          <option>Kids</option>
        </select>
      </div>

      <div className="filter-item">
        <label>Occasion</label>
        <select
          name="occasion"
          value={filters.occasion}
          onChange={handleChange}
        >
          <option>All</option>
          <option>Casual</option>
          <option>Work</option>
          <option>Travel</option>
        </select>
      </div>

      <div className="filter-item">
        <label>Work</label>
        <select name="work" value={filters.work} onChange={handleChange}>
          <option>All</option>
          <option>Handmade</option>
          <option>Machine</option>
        </select>
      </div>

      <div className="filter-item">
        <label>Fabric</label>
        <select name="fabric" value={filters.fabric} onChange={handleChange}>
          <option>All</option>
          <option>Cotton</option>
          <option>Wool</option>
          <option>Denim</option>
        </select>
      </div>
    </aside>
  );
};

export default FilterPanel;
