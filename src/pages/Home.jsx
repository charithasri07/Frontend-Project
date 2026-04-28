import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getApprovedProducts, searchProducts, getProductImageUrl, addToCart } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FaShoppingCart } from 'react-icons/fa';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [searchParams]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const keyword = searchParams.get('search');
      const res = keyword
        ? await searchProducts(keyword)
        : await getApprovedProducts();
      setProducts(res.data);
    } catch (err) {
      console.error('Failed to fetch products', err);
    }
    setLoading(false);
  };

  const handleAddToCart = async (productId) => {
    if (!user) {
      setMessage('Please login to add items to cart');
      setTimeout(() => setMessage(''), 3000);
      return;
    }
    try {
      await addToCart(user.id, productId, 1);
      setMessage('Added to cart!');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Failed to add to cart');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="home-page">
      <h2>🎨 Tribal Art Gallery</h2>
      <p className="subtitle">Discover unique handcrafted tribal art pieces</p>
      {message && <div className="alert alert-info">{message}</div>}
      {products.length === 0 ? (
        <div className="empty-state">
          <p>No products found. {searchParams.get('search') && 'Try a different search.'}</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                {product.imageName ? (
                  <img src={getProductImageUrl(product.id)} alt={product.name} />
                ) : (
                  <div className="no-image">🎨</div>
                )}
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-desc">{product.description ? product.description.substring(0, 100) : ''}...</p>
                <p className="product-category">{product.category}</p>
                <div className="product-footer">
                  <span className="product-price">₹{product.price}</span>
                  {user?.role === 'CUSTOMER' && (
                    <button className="btn btn-sm btn-primary" onClick={() => handleAddToCart(product.id)}>
                      <FaShoppingCart /> Add to Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
