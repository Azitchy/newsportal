import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">NewsPortal</div>
      <ul className="navbar-links">
        <li>Home</li>
        <li>Politics</li>
        <li>Society</li>
        <li>Sports</li>
        <li>Business</li>
        <li>World</li>
        <li>Technology</li>
        <li>Entertainment</li>
      </ul>
      <input className="navbar-search" type="text" placeholder="Search..." />
    </nav>
  );
};

export default Navbar;
