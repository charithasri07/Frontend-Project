import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:1813/api',
});

// User APIs
export const registerUser = (userData) => API.post('/users/register', userData);
export const loginUser = (credentials) => API.post('/users/login', credentials);
export const getUserById = (id) => API.get(`/users/${id}`);
export const getAllUsers = () => API.get('/users');
export const getUsersByRole = (role) => API.get(`/users/role/${role}`);
export const getPendingUsers = () => API.get('/users/pending');
export const approveUser = (id) => API.put(`/users/${id}/approve`);
export const changeUserRole = (id, role) => API.put(`/users/${id}/role`, { role });
export const deleteUser = (id) => API.delete(`/users/${id}`);
export const forgotPassword = (email, luckyNumber) => API.post('/users/forgot-password', { email, luckyNumber });
export const changePassword = (id, currentPassword, newPassword) => API.put(`/users/${id}/change-password`, { currentPassword, newPassword });
export const updateProfile = (id, userData) => API.put(`/users/${id}/profile`, userData);
export const getAdminDashboard = () => API.get('/users/admin/dashboard');

// Product APIs
export const addProduct = (formData) => API.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getProductById = (id) => API.get(`/products/${id}`);
export const getAllProducts = () => API.get('/products');
export const getApprovedProducts = () => API.get('/products/approved');
export const searchProducts = (keyword) => API.get(`/products/search?keyword=${encodeURIComponent(keyword)}`);
export const getProductsByArtisan = (artisanId) => API.get(`/products/artisan/${artisanId}`);
export const getPendingProducts = () => API.get('/products/pending');
export const approveProduct = (id, message) => API.put(`/products/${id}/approve`, { message });
export const rejectProduct = (id, message) => API.put(`/products/${id}/reject`, { message });
export const updateProduct = (id, formData) => API.put(`/products/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteProduct = (id) => API.delete(`/products/${id}`);
export const getArtisanDashboard = (artisanId) => API.get(`/products/artisan/${artisanId}/dashboard`);
export const getProductImageUrl = (id) => `http://localhost:1813/api/products/${id}/image`;

// Cart APIs
export const getCart = (customerId) => API.get(`/cart/${customerId}`);
export const addToCart = (customerId, productId, quantity) => API.post(`/cart/${customerId}/add`, { productId, quantity });
export const removeFromCart = (customerId, productId) => API.delete(`/cart/${customerId}/remove/${productId}`);
export const updateCartQuantity = (customerId, productId, quantity) => API.put(`/cart/${customerId}/update`, { productId, quantity });
export const clearCart = (customerId) => API.delete(`/cart/${customerId}/clear`);

// Order APIs
export const placeOrder = (customerId) => API.post(`/orders/${customerId}`);
export const getCustomerOrders = (customerId) => API.get(`/orders/customer/${customerId}`);
export const getOrderById = (orderId) => API.get(`/orders/${orderId}`);
export const getCustomerOrderStats = (customerId) => API.get(`/orders/customer/${customerId}/stats`);

export default API;
