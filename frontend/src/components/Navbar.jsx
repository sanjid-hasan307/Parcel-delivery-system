import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaQuestionCircle, FaUserShield, FaInfoCircle } from 'react-icons/fa';
import logo from '../assets/logo.png';
import '@/styles/Navbar.css'; 

const Navbar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <img src={logo} alt="CarryWave Delivery Logo" className="navbar-logo" />
        <Link to="/" className="navbar-title">
          CarryWave Delivery
        </Link>
      </div>
      <ul className="navbar-nav">
        <li>
          <Link to="/" className="navbar-nav-link">
            <FaHome /> Home
          </Link>
        </li>
        <li>
          <Link to="/support" className="navbar-nav-link">
            <FaQuestionCircle /> Support
          </Link>
        </li>
        <li>
          <Link to="/about" className="navbar-nav-link">
            <FaInfoCircle /> About
          </Link>
        </li>
        <li>
          <Link to="/admin/login" className="navbar-nav-link">
            <FaUserShield /> Admin
          </Link>
        </li>
        <li className="navbar-time-container">
          <span className="navbar-time">{time.toLocaleTimeString()}</span>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
