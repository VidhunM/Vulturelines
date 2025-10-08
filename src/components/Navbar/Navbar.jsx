import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="nav">
      <div className="nav__left">
        <Link to="/" className="logo" aria-label="Home">
          <img src="/Vultureline_img1.png" alt="Vultureline logo" />
        </Link>
      </div>

      <button
        className={`menu-toggle ${isOpen ? 'open' : ''}`}
        aria-label="Open menu"
        onClick={() => setIsOpen((v) => !v)}
      >
        V
      </button>

      <div
        className={`menu-overlay ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      ></div>

      <div className={`nav__right ${isOpen ? 'open' : ''}`}>
        <nav className="right__sidebar">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/service" onClick={() => setIsOpen(false)}>Service</Link>
          <Link to="/projects" onClick={() => setIsOpen(false)}>Projects</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
        </nav>
      </div>
    </div>
  );
};


