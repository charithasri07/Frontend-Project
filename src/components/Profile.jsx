import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile, changePassword, getUserById } from '../services/api';

const Profile = () => {
  const { user, setUser } = useAuth();
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    luckyNumber: user?.luckyNumber || '',
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState('');
  const [pwMessage, setPwMessage] = useState('');
  const [error, setError] = useState('');
  const [pwError, setPwError] = useState('');

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await updateProfile(user.id, {
        fullName: formData.fullName,
        phone: formData.phone,
        luckyNumber: parseInt(formData.luckyNumber),
      });
      const res = await getUserById(user.id);
      const updatedUser = res.data;
      setUser(updatedUser);
      sessionStorage.setItem('user', JSON.stringify(updatedUser));
      setMessage('Profile updated successfully');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update profile');
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwMessage('');
    setPwError('');
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPwError('Passwords do not match');
      return;
    }
    if (passwordData.newPassword.length < 6) {
      setPwError('Password must be at least 6 characters');
      return;
    }
    try {
      await changePassword(user.id, passwordData.currentPassword, passwordData.newPassword);
      setPwMessage('Password changed successfully');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setPwError(err.response?.data?.error || 'Failed to change password');
    }
  };

  return (
    <div className="profile-page">
      <h2>My Profile</h2>
      <div className="profile-grid">
        <div className="card">
          <h3>Profile Information</h3>
          {message && <div className="alert alert-success">{message}</div>}
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleProfileUpdate}>
            <div className="form-group">
              <label>Email (cannot change)</label>
              <input type="email" value={user?.email || ''} disabled />
            </div>
            <div className="form-group">
              <label>Role</label>
              <input type="text" value={user?.role || ''} disabled />
            </div>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="text" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Lucky Number</label>
              <input type="number" value={formData.luckyNumber} onChange={(e) => setFormData({ ...formData, luckyNumber: e.target.value })} required />
            </div>
            <button type="submit" className="btn btn-primary">Update Profile</button>
          </form>
        </div>
        <div className="card">
          <h3>Change Password</h3>
          {pwMessage && <div className="alert alert-success">{pwMessage}</div>}
          {pwError && <div className="alert alert-error">{pwError}</div>}
          <form onSubmit={handlePasswordChange}>
            <div className="form-group">
              <label>Current Password</label>
              <input type="password" value={passwordData.currentPassword} onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input type="password" value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Confirm New Password</label>
              <input type="password" value={passwordData.confirmPassword} onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })} required />
            </div>
            <button type="submit" className="btn btn-primary">Change Password</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
