import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FaTachometerAlt, FaUsers, FaBoxOpen, FaUser, FaShoppingCart,
  FaClipboardList, FaStore, FaPlusCircle, FaCheckCircle, FaList
} from 'react-icons/fa';

const Sidebar = () => {
  const { user } = useAuth();

  if (!user) return null;

  const menuItems = {
    ADMIN: [
      { path: '/admin/dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
      { path: '/admin/users', label: 'User Management', icon: <FaUsers /> },
      { path: '/admin/products', label: 'Products', icon: <FaBoxOpen /> },
      { path: '/admin/profile', label: 'Profile', icon: <FaUser /> },
    ],
    ARTISAN: [
      { path: '/artisan/dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
      { path: '/artisan/products', label: 'My Products', icon: <FaStore /> },
      { path: '/artisan/profile', label: 'Profile', icon: <FaUser /> },
    ],
    CONSULTANT: [
      { path: '/consultant/dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
      { path: '/consultant/artisans', label: 'Artisan Management', icon: <FaUsers /> },
      { path: '/consultant/products', label: 'Waitlist Products', icon: <FaCheckCircle /> },
      { path: '/consultant/profile', label: 'Profile', icon: <FaUser /> },
    ],
    CUSTOMER: [
      { path: '/', label: 'Shop', icon: <FaStore /> },
      { path: '/customer/profile', label: 'Profile', icon: <FaUser /> },
      { path: '/customer/cart', label: 'Cart', icon: <FaShoppingCart /> },
      { path: '/customer/orders', label: 'Orders', icon: <FaClipboardList /> },
    ],
  };

  const items = menuItems[user.role] || [];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>{user.role} Panel</h3>
      </div>
      <ul className="sidebar-menu">
        {items.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
