import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src="Mask group.png" alt="Click & Cater" style="height: 50px;"/>
        <span style={{ marginLeft: "10px", color: "#333", fontSize: "1.5em", fontWeight: "bold" }}>Click & Cater</span>
      </div>
      <div className="nav-links">
        <Link to="/" className="active">Home</Link>
        <div className="dropdown">
          <a href="#">Orders</a>
          <div className="dropdown-content">
            <Link to="/orders/custom">Custom Order</Link>
            <Link to="/menu">Menu</Link>
          </div>
        </div>
        <Link to="/gallery">Events Gallery</Link>
        <Link to="/about">About Us</Link>
        <div className="dropdown">
          <a href="#">Sign In</a>
          <div className="dropdown-content">
            <Link to="/signin">Sign In</Link>
            <Link to="/signup">Sign Up</Link>
          </div>
        </div>
      </div>
      <div className="nav-right">
        <Link to="/cart"><img src="cart.jpg" alt="Cart" className="cart-img"/></Link>
        <input type="search" placeholder="Search"/>
        <button className="contact-btn">Contact Us</button>
      </div>
    </nav>
  );
}

export default Navbar;
