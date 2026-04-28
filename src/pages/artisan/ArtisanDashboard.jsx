import { useState, useEffect } from 'react';
import { getArtisanDashboard } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { FaBoxOpen, FaCheckCircle, FaClock, FaTimesCircle, FaMoneyBillWave, FaShoppingBag } from 'react-icons/fa';

const ArtisanDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (user) fetchStats();
  }, [user]);

  const fetchStats = async () => {
    try {
      const res = await getArtisanDashboard(user.id);
      setStats(res.data);
    } catch (err) {
      console.error('Failed to fetch stats', err);
    }
  };

  if (!stats) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard">
      <h2>Artisan Dashboard</h2>
      <p>Welcome, {user.fullName}!</p>
      <div className="stats-grid">
        <div className="stat-card">
          <FaBoxOpen className="stat-icon" />
          <div>
            <h3>{stats.totalProducts}</h3>
            <p>Total Products</p>
          </div>
        </div>
        <div className="stat-card">
          <FaCheckCircle className="stat-icon" />
          <div>
            <h3>{stats.approvedProducts}</h3>
            <p>Approved</p>
          </div>
        </div>
        <div className="stat-card">
          <FaClock className="stat-icon" />
          <div>
            <h3>{stats.pendingProducts}</h3>
            <p>Pending</p>
          </div>
        </div>
        <div className="stat-card">
          <FaTimesCircle className="stat-icon" />
          <div>
            <h3>{stats.rejectedProducts}</h3>
            <p>Rejected</p>
          </div>
        </div>
        <div className="stat-card highlight">
          <FaShoppingBag className="stat-icon" />
          <div>
            <h3>{stats.totalSold}</h3>
            <p>Items Sold</p>
          </div>
        </div>
        <div className="stat-card highlight">
          <FaMoneyBillWave className="stat-icon" />
          <div>
            <h3>₹{stats.totalIncome}</h3>
            <p>Total Income</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtisanDashboard;
