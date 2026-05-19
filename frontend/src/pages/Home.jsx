import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        setProducts(res.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <div style={{textAlign:'center', marginTop:'5rem'}}>Curating collection...</div>;

  return (
    <div>
      <div className="hero">
        <div className="container">
          <h1 className="serif">Curated Essentials for the Modern Home.</h1>
          <p style={{color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto'}}>
            Discover our collection of handcrafted, sustainable, and aesthetically pleasing objects designed to elevate your everyday rituals.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
