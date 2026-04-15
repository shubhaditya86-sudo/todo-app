import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className="nav-item">
          <span className="icon">📊</span>
          <span className="label">Tasks</span>
        </NavLink>
        <NavLink to="/analytics" className="nav-item">
          <span className="icon">📈</span>
          <span className="label">Stats</span>
        </NavLink>


        <NavLink to="/profile" className="nav-item">
          <span className="icon">👤</span>
          <span className="label">Profile</span>
        </NavLink>
      </nav>
      <div className="sidebar-bottom">
        <button className="logout-btn" onClick={handleLogout}>
          <span className="icon">🚪</span>
          <span className="label">Logout</span>
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
