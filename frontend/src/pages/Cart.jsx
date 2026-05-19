import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag } from 'lucide-react';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Cart = () => {
  const { cart, removeFromCart, getCartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    setLoading(true);
    try {
      const items = cart.map(item => ({ productId: item.id, quantity: item.quantity }));
      await axios.post('http://localhost:5000/api/orders', { items });
      clearCart();
      alert('Order placed successfully! Your items will be shipped soon.');
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container" style={{textAlign:'center', marginTop:'8rem'}}>
        <ShoppingBag size={48} color="var(--text-muted)" style={{marginBottom:'1rem'}} />
        <h2 className="serif" style={{fontSize: '2rem', marginBottom: '1rem'}}>Your cart is empty.</h2>
        <p style={{color:'var(--text-muted)', marginBottom:'2rem'}}>Discover objects to elevate your everyday.</p>
        <button onClick={() => navigate('/')} className="btn btn-outline">Return to Shop</button>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="cart-container">
        <h1 className="serif" style={{fontSize: '3rem', marginBottom: '2rem'}}>Shopping Bag</h1>
        
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.imageUrl} alt={item.name} className="cart-item-img" />
              <div style={{flexGrow: 1}}>
                <h3 className="serif" style={{fontSize: '1.25rem', marginBottom:'0.25rem'}}>{item.name}</h3>
                <p style={{color: 'var(--text-muted)', fontSize:'0.9rem'}}>Qty: {item.quantity}</p>
              </div>
              <div style={{textAlign: 'right'}}>
                <p style={{fontWeight: 600, fontSize:'1.1rem', marginBottom:'0.5rem'}}>${(item.price * item.quantity).toFixed(2)}</p>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  style={{background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer'}}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <p style={{fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '0.5rem'}}>Subtotal</p>
          <p className="serif" style={{fontSize: '2.5rem', marginBottom: '2rem'}}>${getCartTotal().toFixed(2)}</p>
          
          <button 
            onClick={handleCheckout} 
            className="btn btn-primary" 
            style={{width: '100%', padding: '1rem', fontSize: '1rem'}}
            disabled={loading}
          >
            {loading ? 'Processing...' : (user ? 'Proceed to Checkout' : 'Login to Checkout')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
