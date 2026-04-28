import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export const Header = () => {
  // Haetaan tila Contextista
  const context = useContext(CartContext);
  
  if (!context) return null; // Pakollinen tarkistus TypeScriptin takia
  
  const cartCount = context.cart.length;

  return (
    <header style={{ backgroundColor: '#f8f9fa', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ddd', marginBottom: '2rem' }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#333', fontSize: '1.5rem', fontWeight: 'bold' }}>
        Verkkokauppa React
      </Link>
      
      <div style={{ fontSize: '1.2rem', background: '#e9ecef', padding: '0.5rem 1rem', borderRadius: '8px' }}>
        🛒 Ostoskori: <strong>{cartCount}</strong>
      </div>
    </header>
  );
};