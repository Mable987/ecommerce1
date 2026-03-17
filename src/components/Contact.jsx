import React from "react";
import "../components/css/style.css";

function Contact() {
  return (
    <div id="contact" className="contact-section">

      <h1>Contact Us</h1>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>Email: support@shopease.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Kochi, Kerala</p>
        </div>

        <form className="contact-form">

          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <textarea placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>

        </form>

      </div>

    </div>
  );
}

export default Contact;