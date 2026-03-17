import React from "react";
import { Link } from "react-router-dom";
import "../components/css/style.css";

function Home() {
  return (
    <div className="home">

      <div className="hero">
        <h1>Welcome to ShopEase</h1>
        <p>Find the best gadgets at the best prices</p>

        <Link to="/products">
          <button className="shop-btn">Shop Now</button>
        </Link>
      </div>

      <div className="home-info">
        <h2>Why Shop With Us?</h2>

        <div className="features">

          <div className="feature">
            <h3>Quality Products</h3>
            <p>We provide high quality gadgets and accessories.</p>
          </div>

          <div className="feature">
            <h3>Fast Delivery</h3>
            <p>Quick and reliable shipping for all orders.</p>
          </div>

          <div className="feature">
            <h3>Secure Payment</h3>
            <p>Safe and secure payment methods.</p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Home;