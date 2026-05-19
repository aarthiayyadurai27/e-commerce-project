import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User as UserIcon, LogOut, LayoutDashboard } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          Maison & Co.
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-item">Shop</Link>
          
          {user?.role === 'admin' && (
            <Link to="/admin" className="nav-item" style={{display:'flex', alignItems:'center', gap:'4px'}}>
              <LayoutDashboard size={18} /> Admin
            </Link>
          )}

          <Link to="/cart" className="nav-item cart-icon">
            <ShoppingBag size={22} />
            {cartItemsCount > 0 && <span className="cart-badge">{cartItemsCount}</span>}
          </Link>

          {user ? (
            <div style={{display:'flex', alignItems:'center', gap:'1rem'}}>
              <span className="nav-item" style={{display:'flex', alignItems:'center', gap:'4px', color:'var(--text-muted)'}}>
                <UserIcon size={18} /> {user.username}
              </span>
              <button onClick={handleLogout} className="btn btn-outline" style={{padding:'0.4rem 0.8rem', fontSize:'0.8rem'}}>
                <LogOut size={14} /> Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary" style={{padding:'0.5rem 1rem', fontSize:'0.85rem'}}>
              Log In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
