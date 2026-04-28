import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { loginUser, forgotPassword } from '../../services/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [luckyNumber, setLuckyNumber] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [forgotError, setForgotError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    try {
      const res = await loginUser({ email, password });
      login(res.data);
      const role = res.data.role;
      if (role === 'ADMIN') navigate('/admin/dashboard');
      else if (role === 'ARTISAN') navigate('/artisan/dashboard');
      else if (role === 'CONSULTANT') navigate('/consultant/dashboard');
      else navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setForgotError('');
    setNewPassword('');
    if (!forgotEmail || !luckyNumber) {
      setForgotError('Please fill in all fields');
      return;
    }
    try {
      const res = await forgotPassword(forgotEmail, parseInt(luckyNumber));
      setNewPassword(res.data.newPassword);
    } catch (err) {
      setForgotError(err.response?.data?.error || 'Failed to reset password');
    }
  };

  return (
    <div className="auth-container">
      {!showForgot ? (
        <div className="auth-card">
          <h2>Login</h2>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" required />
            </div>
            <button type="submit" className="btn btn-primary btn-full">Login</button>
          </form>
          <div className="auth-links">
            <button className="link-btn" onClick={() => setShowForgot(true)}>Forgot Password?</button>
            <p>Don't have an account? <Link to="/register">Sign Up</Link></p>
          </div>
        </div>
      ) : (
        <div className="auth-card">
          <h2>Forgot Password</h2>
          {forgotError && <div className="alert alert-error">{forgotError}</div>}
          {newPassword && (
            <div className="alert alert-success">
              Your new password is: <strong>{newPassword}</strong>
              <br />Copy it and use it to login.
            </div>
          )}
          <form onSubmit={handleForgotPassword}>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} placeholder="Enter your email" required />
            </div>
            <div className="form-group">
              <label>Lucky Number</label>
              <input type="number" value={luckyNumber} onChange={(e) => setLuckyNumber(e.target.value)} placeholder="Enter your lucky number" required />
            </div>
            <button type="submit" className="btn btn-primary btn-full">Reset Password</button>
          </form>
          <div className="auth-links">
            <button className="link-btn" onClick={() => { setShowForgot(false); setNewPassword(''); }}>Back to Login</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
