import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    const fetchOrders = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/orders/admin/all');
        setOrders(res.data);
      } catch (err) {
        console.error('Failed to fetch orders', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user, navigate]);

  const handleStatusChange = async (orderId, status) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, { status });
      setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o));
    } catch (err) {
      alert('Failed to update status');
    }
  };

  if (loading) return <div style={{textAlign:'center', marginTop:'4rem'}}>Loading dashboard...</div>;

  return (
    <div className="container" style={{paddingTop: '4rem'}}>
      <h1 className="serif" style={{fontSize: '3rem', marginBottom: '1rem'}}>Admin Dashboard</h1>
      <p style={{color: 'var(--text-muted)', marginBottom: '3rem'}}>Manage store orders and fulfillment.</p>

      <div style={{background: 'var(--surface)', padding: '2rem', borderRadius: '4px', border: '1px solid var(--border)'}}>
        <h2 className="serif" style={{fontSize: '1.5rem', marginBottom: '1rem'}}>Recent Orders</h2>
        
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td>#{order.id.toString().padStart(4, '0')}</td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td style={{fontWeight: 500}}>${order.totalAmount.toFixed(2)}</td>
                <td>
                  <span style={{
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '40px', 
                    fontSize: '0.8rem',
                    background: order.status === 'pending' ? '#FEF3C7' : '#D1FAE5',
                    color: order.status === 'pending' ? '#92400E' : '#065F46'
                  }}>
                    {order.status.toUpperCase()}
                  </span>
                </td>
                <td>
                  <select 
                    value={order.status} 
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    style={{padding: '0.4rem', borderRadius: '4px', border: '1px solid var(--border)'}}
                  >
                    <option value="pending">Pending</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan="5" style={{textAlign: 'center', padding: '2rem', color: 'var(--text-muted)'}}>No orders found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
