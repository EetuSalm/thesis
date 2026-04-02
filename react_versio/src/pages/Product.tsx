import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById, type Product } from '../api/api';

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (id) {
      getProductById(id).then((data) => {
        setProduct(data);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) return <p style={{ padding: '2rem' }}>Ladataan tuotteen tietoja...</p>;
  if (!product) return <p style={{ padding: '2rem' }}>Tuotetta ei löytynyt.</p>;

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#0056b3' }}>
        ← Takaisin etusivulle
      </Link>
      
      <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem', flexWrap: 'wrap' }}>
        <img 
          src={product.thumbnail} 
          alt={product.title} 
          style={{ width: '300px', borderRadius: '8px', border: '1px solid #eee' }} 
        />
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h1>{product.title}</h1>
          <h2 style={{ color: '#d9534f' }}>{product.price} €</h2>
          <p style={{ lineHeight: '1.6' }}>{product.description}</p>
          <button style={{ 
            padding: '10px 20px', 
            fontSize: '1.1rem', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer',
            marginTop: '1rem'
          }}>
            Lisää ostoskoriin
          </button>
        </div>
      </div>
    </div>
  );
}