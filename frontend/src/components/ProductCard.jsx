import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">
      <img src={product.imageUrl} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3 className="product-title serif">{product.name}</h3>
        <p style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', flexGrow: 1}}>
          {product.description}
        </p>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button 
            onClick={() => addToCart(product)}
            className="btn btn-outline" 
            style={{padding: '0.5rem 1rem', borderRadius: '4px'}}
            disabled={product.stock <= 0}
          >
            <ShoppingBag size={16} /> {product.stock > 0 ? 'Add' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
