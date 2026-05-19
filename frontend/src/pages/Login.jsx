import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { login, register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        await register(formData.username, formData.email, formData.password);
      }
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred');
    }
  };

  return (
    <div className="container">
      <div className="auth-container">
        <h2 className="serif" style={{fontSize: '2.5rem', marginBottom: '2rem'}}>
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        {error && <p style={{color: 'var(--primary)', marginBottom: '1rem'}}>{error}</p>}
        
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              className="input-field"
              type="text"
              placeholder="Username"
              value={formData.username}
              onChange={e => setFormData({...formData, username: e.target.value})}
              required
            />
          )}
          <input
            className="input-field"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
            required
          />
          <input
            className="input-field"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={e => setFormData({...formData, password: e.target.value})}
            required
          />
          <button type="submit" className="btn btn-primary" style={{width: '100%', padding: '1rem', marginTop:'1rem'}}>
            {isLogin ? 'Sign In' : 'Join Maison'}
          </button>
        </form>
        
        <p style={{marginTop: '2rem', color: 'var(--text-muted)'}}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            style={{background:'none', border:'none', color:'var(--text-main)', cursor:'pointer', fontWeight: 600, textDecoration: 'underline'}}
          >
            {isLogin ? 'Register' : 'Log In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
