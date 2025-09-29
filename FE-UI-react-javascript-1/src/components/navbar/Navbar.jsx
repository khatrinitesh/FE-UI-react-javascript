import React, { useState } from "react";
import "./navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };
  return (
    <nav className="navbar" aria-label="Main Navigation">
      <div className="navbar-brand">MySite</div>

      {/* Hamburger Button (visible on mobile) */}
      <button
        className="menu-toggle"
        onClick={toggleMenu}
        aria-expanded={menuOpen}
        aria-controls="main-menu"
        aria-label="Toggle menu"
      >
        ☰
      </button>

      {/* Navigation Links */}
      <ul id="main-menu" className={`navbar-links ${menuOpen ? "open" : ""}`}>
        <li>
          <a href="home" tabIndex="0">
            Home 1
          </a>
        </li>
        <li>
          <a href="about" tabIndex="0">
            About 1
          </a>
        </li>
        <li>
          <a href="services" tabIndex="0">
            Services
          </a>
        </li>
        <li>
          <a href="contact" tabIndex="0">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
