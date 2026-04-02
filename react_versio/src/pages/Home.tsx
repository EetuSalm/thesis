import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, type Product } from '../api/api';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Ladataan tuotteita...</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Verkkokauppa (React)</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
        {products.map((product) => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
            <img src={product.thumbnail} alt={product.title} style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover' }} />
            <h3>{product.title}</h3>
            <p>{product.price} €</p>
            <Link to={`/product/${product.id}`}>Katso tiedot</Link>
          </div>
        ))}
      </div>
    </div>
  );
}