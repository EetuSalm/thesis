import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import { Product } from './pages/Product';
import { Header } from './components/Header';
import { CartProvider } from './context/CartContext'; // 1. Tuodaan Provider

function App() {
  return (
    // 2. Kääritään koko sovellus Provideriin
    <CartProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<Product />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;