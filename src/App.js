import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Shop from "./components/Shop";
import SEO from "./components/SEO";

const App = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <>
      <SEO
        title="Discover Our Products | Meta Muse"
        description="Explore sustainable and stylish products from Meta Muse."
      />
      <Navbar />
      <Shop products={products} />
      <Footer />
    </>
  );
};

export default App;
