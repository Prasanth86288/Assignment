// src/components/Shop.js
import React, { useState } from "react";
import ProductCard from "./ProductCard";
import FilterPanel from "./FilterPanel";
import Header from "./Header";
import "../styles/shop.css";

const Shop = ({ products }) => {
  const [filteredProducts, setFilteredProducts] = useState(products);

  const handleFilterChange = (filters) => {
    let result = products;
    if (filters.customizable) {
      result = result.filter((p) => p.rating.rate > 4);
    }
    setFilteredProducts(result);
  };

  return (
    <main className="shop-container">
      <Header />

      <div className="shop-layout">
        <FilterPanel onFilterChange={handleFilterChange} />

        <section className="shop-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </div>
    </main>
  );
};

export default Shop;
