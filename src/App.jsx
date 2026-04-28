import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import AdminProducts from './pages/admin/AdminProducts';
import ArtisanDashboard from './pages/artisan/ArtisanDashboard';
import MyProducts from './pages/artisan/MyProducts';
import ConsultantDashboard from './pages/consultant/ConsultantDashboard';
import ArtisanManagement from './pages/consultant/ArtisanManagement';
import WaitlistProducts from './pages/consultant/WaitlistProducts';
import CustomerProfile from './pages/customer/CustomerProfile';
import CartPage from './pages/customer/CartPage';
import Checkout from './pages/customer/Checkout';
import OrdersPage from './pages/customer/OrdersPage';
import Profile from './components/Profile';
import './App.css';

const ProtectedRoute = ({ children, roles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
  return children;
};

const AppRoutes = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/dashboard" element={<ProtectedRoute roles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute roles={['ADMIN']}><UserManagement /></ProtectedRoute>} />
        <Route path="/admin/products" element={<ProtectedRoute roles={['ADMIN']}><AdminProducts /></ProtectedRoute>} />
        <Route path="/admin/profile" element={<ProtectedRoute roles={['ADMIN']}><Profile /></ProtectedRoute>} />
        <Route path="/artisan/dashboard" element={<ProtectedRoute roles={['ARTISAN']}><ArtisanDashboard /></ProtectedRoute>} />
        <Route path="/artisan/products" element={<ProtectedRoute roles={['ARTISAN']}><MyProducts /></ProtectedRoute>} />
        <Route path="/artisan/profile" element={<ProtectedRoute roles={['ARTISAN']}><Profile /></ProtectedRoute>} />
        <Route path="/consultant/dashboard" element={<ProtectedRoute roles={['CONSULTANT']}><ConsultantDashboard /></ProtectedRoute>} />
        <Route path="/consultant/artisans" element={<ProtectedRoute roles={['CONSULTANT']}><ArtisanManagement /></ProtectedRoute>} />
        <Route path="/consultant/products" element={<ProtectedRoute roles={['CONSULTANT']}><WaitlistProducts /></ProtectedRoute>} />
        <Route path="/consultant/profile" element={<ProtectedRoute roles={['CONSULTANT']}><Profile /></ProtectedRoute>} />
        <Route path="/customer/profile" element={<ProtectedRoute roles={['CUSTOMER']}><CustomerProfile /></ProtectedRoute>} />
        <Route path="/customer/cart" element={<ProtectedRoute roles={['CUSTOMER']}><CartPage /></ProtectedRoute>} />
        <Route path="/customer/checkout" element={<ProtectedRoute roles={['CUSTOMER']}><Checkout /></ProtectedRoute>} />
        <Route path="/customer/orders" element={<ProtectedRoute roles={['CUSTOMER']}><OrdersPage /></ProtectedRoute>} />
      </Routes>
    </Layout>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
