import React from "react";
import "../components/css/style.css";

function Products({ products }) {
  return (
    <div id="products" className="products-page">
      <h1>Our Products</h1>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">

            <img
              src={product.image}
              alt={product.name}
            />

            <h3>{product.name}</h3>

            <p>₹{product.price}</p>

            <button>Add to Cart</button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;