import { useState, useEffect } from 'react';
import { getAdminDashboard } from '../../services/api';
import { FaUsers, FaStore, FaUserTie, FaClock } from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await getAdminDashboard();
      setStats(res.data);
    } catch (err) {
      console.error('Failed to fetch stats', err);
    }
  };

  if (!stats) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <FaUsers className="stat-icon" />
          <div>
            <h3>{stats.totalUsers}</h3>
            <p>Total Users</p>
          </div>
        </div>
        <div className="stat-card">
          <FaUsers className="stat-icon" />
          <div>
            <h3>{stats.totalCustomers}</h3>
            <p>Customers</p>
          </div>
        </div>
        <div className="stat-card">
          <FaStore className="stat-icon" />
          <div>
            <h3>{stats.totalArtisans}</h3>
            <p>Artisans</p>
          </div>
        </div>
        <div className="stat-card">
          <FaUserTie className="stat-icon" />
          <div>
            <h3>{stats.totalConsultants}</h3>
            <p>Consultants</p>
          </div>
        </div>
        <div className="stat-card highlight">
          <FaClock className="stat-icon" />
          <div>
            <h3>{stats.pendingApprovals}</h3>
            <p>Pending Approvals</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
