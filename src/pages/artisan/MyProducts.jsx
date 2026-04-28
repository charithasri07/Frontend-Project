import { useState, useEffect } from 'react';
import { getProductsByArtisan, addProduct, deleteProduct, getProductImageUrl } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { FaPlus, FaTrash } from 'react-icons/fa';

const MyProducts = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '', description: '', price: '', category: '', stockQuantity: '1'
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user) fetchProducts();
  }, [user]);

  const fetchProducts = async () => {
    try {
      const res = await getProductsByArtisan(user.id);
      setProducts(res.data);
    } catch (err) {
      console.error('Failed to fetch products', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!formData.name || !formData.description || !formData.price || !formData.category) {
      setError('Please fill all required fields');
      return;
    }
    try {
      const fd = new FormData();
      fd.append('artisanId', user.id);
      fd.append('name', formData.name);
      fd.append('description', formData.description);
      fd.append('price', parseFloat(formData.price));
      fd.append('category', formData.category);
      fd.append('stockQuantity', parseInt(formData.stockQuantity) || 1);
      if (image) fd.append('image', image);

      await addProduct(fd);
      setSuccess('Product added! Waiting for consultant approval.');
      setFormData({ name: '', description: '', price: '', category: '', stockQuantity: '1' });
      setImage(null);
      setShowForm(false);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add product');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      fetchProducts();
    } catch (err) {
      alert('Failed to delete product');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'APPROVED': return 'badge-approved';
      case 'PENDING': return 'badge-pending';
      case 'REJECTED': return 'badge-rejected';
      default: return '';
    }
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <h2>My Products</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <FaPlus /> {showForm ? 'Cancel' : 'Add New Product'}
        </button>
      </div>

      {showForm && (
        <div className="card form-card">
          <h3>Add New Product</h3>
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Product Name *</label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Category *</label>
                <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required>
                  <option value="">Select Category</option>
                  <option value="Pots">Pots</option>
                  <option value="Sarees">Sarees</option>
                  <option value="Jewelry">Jewelry</option>
                  <option value="Paintings">Paintings</option>
                  <option value="Sculptures">Sculptures</option>
                  <option value="Textiles">Textiles</option>
                  <option value="Baskets">Baskets</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Description *</label>
              <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows="3" required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Price (₹) *</label>
                <input type="number" step="0.01" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Stock Quantity</label>
                <input type="number" value={formData.stockQuantity} onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label>Product Image</label>
              <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
            </div>
            <button type="submit" className="btn btn-primary">Submit Product</button>
          </form>
        </div>
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Review Message</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>
                  {p.imageName ? (
                    <img src={getProductImageUrl(p.id)} alt={p.name} className="table-img" />
                  ) : '🎨'}
                </td>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>₹{p.price}</td>
                <td>{p.stockQuantity}</td>
                <td><span className={`badge ${getStatusColor(p.status)}`}>{p.status}</span></td>
                <td>{p.reviewMessage || '-'}</td>
                <td>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr><td colSpan="8" className="empty-row">No products yet. Add your first product!</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyProducts;
