import { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById, type Product as ProductType } from '../api/api';
import { CartContext } from '../context/CartContext'; // 1. Tuodaan Context

export const Product = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<ProductType | null>(null);
  const [loading, setLoading] = useState(true);
  
  // 2. Haetaan funktio Contextista
  const context = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      if (id) {
        const data = await getProductById(id);
        setProduct(data);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p style={{ padding: '2rem' }}>Ladataan tuotteen tietoja...</p>;
  if (!product) return <p style={{ padding: '2rem' }}>Tuotetta ei löytynyt.</p>;

  return (
    <div style={{ padding: '0 2rem 2rem 2rem' }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#007bff' }}>&larr; Takaisin etusivulle</Link>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '2rem' }}>
        <img src={product.thumbnail} alt={product.title} style={{ maxWidth: '400px', width: '100%', borderRadius: '8px', border: '1px solid #eee' }} />
        
        <div style={{ maxWidth: '500px' }}>
          <h2 style={{ marginTop: 0 }}>{product.title}</h2>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333' }}>{product.price} €</p>
          <p style={{ lineHeight: '1.6' }}>{product.description}</p>
          
          {/* 3. Käytetään Contextista haettua funktiota nappulassa */}
          <button 
            onClick={() => context?.addToCart(product)} 
            style={{ padding: '0.75rem 1.5rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', fontSize: '1rem', cursor: 'pointer', marginTop: '1rem' }}
          >
            Lisää ostoskoriin
          </button>
        </div>
      </div>
    </div>
  );
};