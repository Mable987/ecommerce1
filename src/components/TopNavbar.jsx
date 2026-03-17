import React from "react";
import { Link } from "react-router-dom";
import { Nav  } from "react-bootstrap";
import { Navbar } from "react-bootstrap";
import "../components/css/style.css";

function TopNavbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <h2>ShopEase</h2>
      </div>

      <ul className="nav-links">
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>

        <li>
          <a href="#services">Services</a>
        </li>
        <li>
          <a href="#products">Products</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

    </nav>
  );
}

export default TopNavbar;