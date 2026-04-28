import { useState, useEffect } from 'react';
import { getPendingProducts, getAllProducts } from '../../services/api';
import { FaClipboardList, FaBoxOpen, FaClock } from 'react-icons/fa';

const ConsultantDashboard = () => {
  const [stats, setStats] = useState({ pending: 0, total: 0 });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [pendingRes, allRes] = await Promise.all([getPendingProducts(), getAllProducts()]);
      setStats({
        pending: pendingRes.data.length,
        total: allRes.data.length,
      });
    } catch (err) {
      console.error('Failed to fetch stats', err);
    }
  };

  return (
    <div className="dashboard">
      <h2>Consultant Dashboard</h2>
      <div className="stats-grid">
        <div className="stat-card highlight">
          <FaClock className="stat-icon" />
          <div>
            <h3>{stats.pending}</h3>
            <p>Products Pending Approval</p>
          </div>
        </div>
        <div className="stat-card">
          <FaBoxOpen className="stat-icon" />
          <div>
            <h3>{stats.total}</h3>
            <p>Total Products</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultantDashboard;
