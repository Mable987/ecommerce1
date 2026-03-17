import React from "react";
import "../components/css/style.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <h3>ShopEase</h3>
          <p>Your trusted store for quality gadgets and accessories.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>About</p>
          <p>Products</p>
          <p>Contact</p>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@shopease.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Kochi, Kerala</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ShopEase. All Rights Reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;