import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogOut, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Navbar() {
  const { logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className="navbar">
        <Link 
          to="/" 
          className={`nav-link ${isActive('/') ? 'active' : ''}`}
        >
          Home
        </Link>
        <Link 
          to="/authors" 
          className={`nav-link ${isActive('/authors') ? 'active' : ''}`}
        >
          Authors
        </Link>
        <Link 
          to="/map" 
          className={`nav-link ${isActive('/map') ? 'active' : ''}`}
        >
      
          World Map
        </Link>
      </nav>
      
      <button 
        onClick={logout}
        className="logout-btn"
      >
        <LogOut className="w-4 h-4 mr-2" />
        Log Out
      </button>
    </>
  );
}