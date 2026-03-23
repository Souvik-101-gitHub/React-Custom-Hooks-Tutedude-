import React from "react";
import useFetch from "../hooks/useFetch";
import "./ProductList.css";

const ProductList = () => {
  
  const { data, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  
  if (loading) {
    return <div className="spinner">Loading data...</div>;
  }

  
  if (error) {
    return <div className="error">Something went wrong: {error}</div>;
  }

  return (
    <div className="product-list">
      <h1>Product List</h1>

      <div className="products">
        
        {data && data.map((product) => {
            return (
              <div key={product.id} className="product-card">
                <img
                  src={product.images[0]}
                  alt="product"
                />
                <h3>{product.title}</h3>
                <p>{product.description}</p>

                <p>
                  <strong>Price: ${product.price}</strong>
                </p>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default ProductList;