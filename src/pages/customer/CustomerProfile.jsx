import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getCustomerOrderStats } from '../../services/api';
import Profile from '../../components/Profile';

const CustomerProfile = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (user) fetchStats();
  }, [user]);

  const fetchStats = async () => {
    try {
      const res = await getCustomerOrderStats(user.id);
      setStats(res.data);
    } catch (err) {
      console.error('Failed to fetch stats', err);
    }
  };

  return (
    <div>
      {stats && (
        <div className="customer-stats">
          <div className="stats-grid">
            <div className="stat-card">
              <div>
                <h3>{stats.totalOrders}</h3>
                <p>Total Orders</p>
              </div>
            </div>
            <div className="stat-card">
              <div>
                <h3>{stats.totalItemsBought}</h3>
                <p>Items Bought</p>
              </div>
            </div>
            <div className="stat-card">
              <div>
                <h3>₹{stats.totalSpent?.toFixed(2)}</h3>
                <p>Total Spent</p>
              </div>
            </div>
          </div>
        </div>
      )}
      <Profile />
    </div>
  );
};

export default CustomerProfile;
