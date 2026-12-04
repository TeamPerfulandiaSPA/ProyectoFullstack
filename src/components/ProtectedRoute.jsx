import { Navigate, useLocation, Link } from 'react-router-dom';
import { Alert } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

// Envuelve una ruta privada:
//  - sin sesión          -> redirige a /login (y recuerda a dónde quería ir)
//  - con sesión sin rol  -> muestra "acceso denegado"
//  - con sesión y rol    -> muestra la página
export default function ProtectedRoute({ children, rol }) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (rol && user?.rol !== rol) {
    return (
      <main>
        <section className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <Alert variant="danger" role="alert">
              <Alert.Heading>Acceso denegado</Alert.Heading>
              <p className="mb-0">Tu cuenta no tiene permisos para ver esta página.</p>
            </Alert>
            <Link to="/">Volver al inicio</Link>
          </div>
        </section>
      </main>
    );
  }

  return children;
}
