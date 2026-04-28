import { useState, useEffect } from 'react';
import { getPendingProducts, approveProduct, rejectProduct, getProductImageUrl } from '../../services/api';
import { FaCheck, FaTimes, FaEye } from 'react-icons/fa';

const WaitlistProducts = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [message, setMessage] = useState('');
  const [action, setAction] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await getPendingProducts();
      setProducts(res.data);
    } catch (err) {
      console.error('Failed to fetch products', err);
    }
  };

  const handleAction = async () => {
    if (!selectedProduct || !action) return;
    try {
      if (action === 'approve') {
        await approveProduct(selectedProduct.id, message);
      } else {
        await rejectProduct(selectedProduct.id, message);
      }
      setSelectedProduct(null);
      setMessage('');
      setAction('');
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.error || 'Action failed');
    }
  };

  return (
    <div className="management-page">
      <h2>Products Waiting for Approval</h2>
      {products.length === 0 ? (
        <div className="empty-state"><p>No products waiting for approval.</p></div>
      ) : (
        <div className="product-review-grid">
          {products.map(p => (
            <div className="review-card" key={p.id}>
              <div className="review-card-image">
                {p.imageName ? (
                  <img src={getProductImageUrl(p.id)} alt={p.name} />
                ) : (
                  <div className="no-image">🎨</div>
                )}
              </div>
              <div className="review-card-info">
                <h3>{p.name}</h3>
                <p><strong>Category:</strong> {p.category}</p>
                <p><strong>Price:</strong> ₹{p.price}</p>
                <p><strong>Stock:</strong> {p.stockQuantity}</p>
                <p><strong>Artisan:</strong> {p.artisan?.fullName}</p>
                <p className="product-desc">{p.description}</p>
                <div className="review-actions">
                  <button className="btn btn-success" onClick={() => { setSelectedProduct(p); setAction('approve'); }}>
                    <FaCheck /> Approve
                  </button>
                  <button className="btn btn-danger" onClick={() => { setSelectedProduct(p); setAction('reject'); }}>
                    <FaTimes /> Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedProduct && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{action === 'approve' ? 'Approve' : 'Reject'} Product: {selectedProduct.name}</h3>
            <div className="form-group">
              <label>Message for Artisan</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={action === 'approve' ? 'Optional approval message...' : 'Reason for rejection...'}
                rows="3"
              />
            </div>
            <div className="modal-actions">
              <button
                className={`btn ${action === 'approve' ? 'btn-success' : 'btn-danger'}`}
                onClick={handleAction}
              >
                {action === 'approve' ? 'Confirm Approve' : 'Confirm Reject'}
              </button>
              <button className="btn btn-outline" onClick={() => { setSelectedProduct(null); setAction(''); setMessage(''); }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WaitlistProducts;
