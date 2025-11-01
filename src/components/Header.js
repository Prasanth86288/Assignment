// src/components/Header.js
import React from "react";
import "../styles/shop.css";

const Header = () => {
  return (
    <header className="shop-header">
      <div className="breadcrumb">
        <span>Home</span> &nbsp;/&nbsp; <span>Shop</span>
      </div>

      <div className="header-content">
        <h1>DISCOVER OUR PRODUCTS</h1>
        <h2 className="header-subtitle">
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
          scelerisque. Dolor integer scelerisque nibh amet mi ut elementum
          dolor.
        </h2>
      </div>

      <div className="header-actions">
        <button className="filter-toggle">FILTER</button>
        <select className="sort-select" defaultValue="recommended">
          <option value="recommended">Recommended</option>
          <option value="newest">Newest</option>
          <option value="price_low_high">Price: Low to High</option>
          <option value="price_high_low">Price: High to Low</option>
        </select>
      </div>
    </header>
  );
};

export default Header;
