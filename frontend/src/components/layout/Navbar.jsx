import React from 'react';
import { FaBars, FaBell, FaUserCircle } from 'react-icons/fa';

function Navbar({ onMenuClick }) {
  return (
    <nav className="top-navbar">

      <div className="d-flex align-items-center gap-3">

        <button
          className="menu-toggle"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
        >
          <FaBars />
        </button>

        <h5 className="mb-0">Dashboard</h5>

      </div>

      <div className="navbar-right">

        <button className="navbar-icon" aria-label="Notifications">
          <FaBell />
        </button>

        <div className="admin-profile">
          <FaUserCircle />
          <span>Admin</span>
        </div>

      </div>

    </nav>
  );
}

export default Navbar;
