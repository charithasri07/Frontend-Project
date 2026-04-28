import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getCart, removeFromCart, updateCartQuantity, getProductImageUrl } from '../../services/api';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaShoppingBag } from 'react-icons/fa';

const CartPage = () => {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) fetchCart();
  }, [user]);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const res = await getCart(user.id);
      setCart(res.data);
    } catch (err) {
      console.error('Failed to fetch cart', err);
    }
    setLoading(false);
  };

  const handleRemove = async (productId) => {
    try {
      const res = await removeFromCart(user.id, productId);
      setCart(res.data);
    } catch (err) {
      alert('Failed to remove item');
    }
  };

  const handleQuantity = async (productId, newQty) => {
    if (newQty < 1) return;
    try {
      const res = await updateCartQuantity(user.id, productId, newQty);
      setCart(res.data);
    } catch (err) {
      alert('Failed to update quantity');
    }
  };

  if (loading) return <div className="loading">Loading cart...</div>;

  const items = cart?.items || [];
  const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <div className="cart-page">
      <h2>🛒 My Cart</h2>
      {items.length === 0 ? (
        <div className="empty-state">
          <p>Your cart is empty.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>Continue Shopping</button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-image">
                  {item.product.imageName ? (
                    <img src={getProductImageUrl(item.product.id)} alt={item.product.name} />
                  ) : (
                    <div className="no-image-sm">🎨</div>
                  )}
                </div>
                <div className="cart-item-info">
                  <h3>{item.product.name}</h3>
                  <p>{item.product.category}</p>
                  <p className="price">₹{item.product.price}</p>
                </div>
                <div className="cart-item-qty">
                  <button className="btn btn-sm" onClick={() => handleQuantity(item.product.id, item.quantity - 1)}>
                    <FaMinus />
                  </button>
                  <span>{item.quantity}</span>
                  <button className="btn btn-sm" onClick={() => handleQuantity(item.product.id, item.quantity + 1)}>
                    <FaPlus />
                  </button>
                </div>
                <div className="cart-item-total">
                  ₹{(item.product.price * item.quantity).toFixed(2)}
                </div>
                <button className="btn btn-sm btn-danger" onClick={() => handleRemove(item.product.id)}>
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Total: ₹{total.toFixed(2)}</h3>
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/customer/checkout')}>
              <FaShoppingBag /> Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
