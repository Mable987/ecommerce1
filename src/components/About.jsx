import React from "react";
import "../components/css/style.css";
import storeImage from "../assets/images/img_1.jpeg";

function About() {
  return (
    <div className="about-page" id="about">

      <div className="about-container">

        <div className="about-image">
          <img src={storeImage} alt="Store" />
        </div>

        <div className="about-content">
          <h1>About Our Store</h1>

          <p>
            Welcome to <strong>ShopEase</strong>. We are an online store that
            offers high-quality gadgets and accessories at affordable prices.
          </p>

          <p>
            Our goal is to provide customers with the best shopping experience,
            fast delivery, and reliable customer service.
          </p>

          <div className="about-features">
            <div className="feature-box">
              <h3>Quality Products</h3>
              <p>We provide carefully selected high-quality products.</p>
            </div>

            <div className="feature-box">
              <h3>Fast Delivery</h3>
              <p>Quick shipping for all orders.</p>
            </div>

            <div className="feature-box">
              <h3>Secure Payment</h3>
              <p>Safe and trusted payment methods.</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default About;