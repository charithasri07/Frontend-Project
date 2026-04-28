import { useState, useEffect } from 'react';
import { getUsersByRole, deleteUser } from '../../services/api';
import { FaTrash } from 'react-icons/fa';

const ArtisanManagement = () => {
  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    fetchArtisans();
  }, []);

  const fetchArtisans = async () => {
    try {
      const res = await getUsersByRole('ARTISAN');
      setArtisans(res.data);
    } catch (err) {
      console.error('Failed to fetch artisans', err);
    }
  };

  const handleRemove = async (id) => {
    if (!window.confirm('Are you sure you want to remove this artisan?')) return;
    try {
      await deleteUser(id);
      fetchArtisans();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to remove artisan');
    }
  };

  return (
    <div className="management-page">
      <h2>Artisan Management</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {artisans.map(a => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.fullName}</td>
                <td>{a.email}</td>
                <td>{a.phone}</td>
                <td>
                  <span className={`badge ${a.approved ? 'badge-approved' : 'badge-pending'}`}>
                    {a.approved ? 'Active' : 'Pending'}
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-danger" onClick={() => handleRemove(a.id)}>
                    <FaTrash /> Remove
                  </button>
                </td>
              </tr>
            ))}
            {artisans.length === 0 && (
              <tr><td colSpan="6" className="empty-row">No artisans found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ArtisanManagement;
