import { useState, useEffect } from 'react';
import { getAllUsers, approveUser, deleteUser, changeUserRole } from '../../services/api';
import { FaCheck, FaTrash, FaEdit } from 'react-icons/fa';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [roleModal, setRoleModal] = useState(null);
  const [newRole, setNewRole] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await getAllUsers();
      setUsers(res.data);
    } catch (err) {
      console.error('Failed to fetch users', err);
    }
  };

  const handleApprove = async (id) => {
    try {
      await approveUser(id);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to approve');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await deleteUser(id);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete');
    }
  };

  const handleRoleChange = async () => {
    if (!roleModal || !newRole) return;
    try {
      await changeUserRole(roleModal, newRole);
      setRoleModal(null);
      setNewRole('');
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to change role');
    }
  };

  const filteredUsers = filter === 'ALL'
    ? users
    : filter === 'PENDING'
      ? users.filter(u => !u.approved)
      : users.filter(u => u.role === filter);

  return (
    <div className="management-page">
      <h2>User Management</h2>
      <div className="filter-bar">
        {['ALL', 'PENDING', 'CUSTOMER', 'ARTISAN', 'CONSULTANT', 'ADMIN'].map(f => (
          <button
            key={f}
            className={`btn btn-filter ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.fullName}</td>
                <td>{u.email}</td>
                <td>{u.phone}</td>
                <td><span className={`badge badge-${u.role.toLowerCase()}`}>{u.role}</span></td>
                <td>
                  <span className={`badge ${u.approved ? 'badge-approved' : 'badge-pending'}`}>
                    {u.approved ? 'Approved' : 'Pending'}
                  </span>
                </td>
                <td className="actions">
                  {!u.approved && (
                    <button className="btn btn-sm btn-success" onClick={() => handleApprove(u.id)} title="Approve">
                      <FaCheck />
                    </button>
                  )}
                  <button className="btn btn-sm btn-warning" onClick={() => { setRoleModal(u.id); setNewRole(u.role); }} title="Change Role">
                    <FaEdit />
                  </button>
                  {u.role !== 'ADMIN' && (
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(u.id)} title="Delete">
                      <FaTrash />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {roleModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Change User Role</h3>
            <select value={newRole} onChange={(e) => setNewRole(e.target.value)}>
              <option value="CUSTOMER">Customer</option>
              <option value="ARTISAN">Artisan</option>
              <option value="CONSULTANT">Consultant</option>
              <option value="ADMIN">Admin</option>
            </select>
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={handleRoleChange}>Save</button>
              <button className="btn btn-outline" onClick={() => setRoleModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
