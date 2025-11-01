// src/components/ProductCard.js
import React from "react";

const ProductCard = ({ product }) => (
  <div className="product-card">
    <img
      src={product.image}
      alt={product.title}
      className="product-image"
      loading="lazy"
    />
    <h2>{product.title}</h2>
    <p>${product.price}</p>
  </div>
);

export default ProductCard;
