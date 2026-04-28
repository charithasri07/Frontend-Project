import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { placeOrder } from '../../services/api';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError('');
    try {
      await placeOrder(user.id);
      navigate('/customer/orders');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to place order');
    }
    setLoading(false);
  };

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="card">
        <p>Click below to confirm your order. Items in your cart will be ordered.</p>
        <button className="btn btn-primary btn-lg" onClick={handlePlaceOrder} disabled={loading}>
          {loading ? 'Placing Order...' : 'Confirm Order'}
        </button>
      </div>
    </div>
  );
};

export default Checkout;
