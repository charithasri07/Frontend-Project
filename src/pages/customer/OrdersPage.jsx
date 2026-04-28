import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getCustomerOrders, getProductImageUrl } from '../../services/api';

const OrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await getCustomerOrders(user.id);
      setOrders(res.data);
    } catch (err) {
      console.error('Failed to fetch orders', err);
    }
    setLoading(false);
  };

  if (loading) return <div className="loading">Loading orders...</div>;

  return (
    <div className="orders-page">
      <h2>My Orders</h2>
      {orders.length === 0 ? (
        <div className="empty-state"><p>No orders yet.</p></div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <span><strong>Order #{order.id}</strong></span>
                <span>{new Date(order.orderDate).toLocaleDateString()}</span>
                <span className={`badge badge-${order.status.toLowerCase()}`}>{order.status}</span>
                <span className="order-total">₹{order.totalAmount?.toFixed(2)}</span>
              </div>
              <div className="order-items">
                {order.items?.map(item => (
                  <div className="order-item" key={item.id}>
                    <div className="order-item-image">
                      {item.product?.imageName ? (
                        <img src={getProductImageUrl(item.product.id)} alt={item.product.name} />
                      ) : '🎨'}
                    </div>
                    <div>
                      <p><strong>{item.product?.name}</strong></p>
                      <p>Qty: {item.quantity} × ₹{item.priceAtPurchase}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
