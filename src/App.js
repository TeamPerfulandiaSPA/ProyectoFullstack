import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { MenuPrincipal } from './components/MenuPrincipal';
import { Footer } from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Productos from './pages/Productos';
import Contacto from './pages/Contacto';
import Carrito from './pages/Carrito';
import LoginPage from './pages/LoginPage';
import AdminPerfumes from './pages/AdminPerfumes';
import PerfumeForm from './pages/PerfumeForm';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Header />
          <MenuPrincipal />
          <Routes>
            {/* Rutas públicas */}
            <Route path="/" element={<Home />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Rutas protegidas: requieren sesión con rol ADMIN */}
            <Route
              path="/admin/perfumes"
              element={<ProtectedRoute rol="ADMIN"><AdminPerfumes /></ProtectedRoute>}
            />
            <Route
              path="/admin/perfumes/nuevo"
              element={<ProtectedRoute rol="ADMIN"><PerfumeForm /></ProtectedRoute>}
            />
            {/* Ruta dinámica: :id se lee con useParams */}
            <Route
              path="/admin/perfumes/editar/:id"
              element={<ProtectedRoute rol="ADMIN"><PerfumeForm /></ProtectedRoute>}
            />

            {/* Cualquier otra URL vuelve al inicio */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
