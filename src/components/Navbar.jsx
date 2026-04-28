import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { FaSearch, FaUser, FaSignOutAlt } from 'react-icons/fa';

const Navbar = ({ onSearch }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm);
    }
    navigate(`/?search=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">🎨 Tribal Art Gallery</Link>
      </div>
      <form className="navbar-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit"><FaSearch /></button>
      </form>
      <div className="navbar-actions">
        {user ? (
          <>
            <span className="navbar-user">
              <FaUser /> {user.fullName} ({user.role})
            </span>
            <button className="btn btn-outline" onClick={handleLogout}>
              <FaSignOutAlt /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-primary">Login</Link>
            <Link to="/register" className="btn btn-outline">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
