import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { MenuPrincipal } from './components/MenuPrincipal';
import { Footer } from './components/Footer';
import Home from './pages/Home';
import Productos from './pages/Productos';
import Contacto from './pages/Contacto';
import Carrito from './pages/Carrito';
import AdminPerfumes from './pages/AdminPerfumes';
import PerfumeForm from './pages/PerfumeForm';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header />
        <MenuPrincipal />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/carrito" element={<Carrito />} />
          {/* CRUD conectado al backend Spring Boot (Guía 3.2.2) */}
          <Route path="/admin/perfumes" element={<AdminPerfumes />} />
          <Route path="/admin/perfumes/nuevo" element={<PerfumeForm />} />
          <Route path="/admin/perfumes/editar/:id" element={<PerfumeForm />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
