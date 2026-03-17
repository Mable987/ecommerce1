import React from "react";
import "../components/css/style.css";

function Services() {
  return (
    <div id="services" className="services-page">

      <h1 className="services-title">Our Services</h1>

      <div className="services-container">

        <div className="service-card">
          <h3>Fast Delivery</h3>
          <p>
            We provide quick and reliable delivery for all your orders.
          </p>
        </div>

        <div className="service-card">
          <h3>Secure Payment</h3>
          <p>
            Multiple secure payment methods to ensure safe transactions.
          </p>
        </div>

        <div className="service-card">
          <h3>24/7 Support</h3>
          <p>
            Our support team is always ready to help you with your queries.
          </p>
        </div>

        <div className="service-card">
          <h3>Quality Products</h3>
          <p>
            We offer only high-quality and trusted products.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Services;