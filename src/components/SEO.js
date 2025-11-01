import React from "react";

const SEO = ({ title, description }) => (
  <div>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="keywords" content="eco products, sustainable fashion" />
  </div>
);

export default SEO;
