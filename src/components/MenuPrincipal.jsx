import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export function MenuPrincipal() {
  const cart = useCart();
  const cantidad = cart ? cart.totalArticulos : 0;
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();

  const cerrarSesion = async () => {
    await logout();
    navigate('/');
  };

  return (
    <Navbar expand="md" variant="dark" className="menu-principal">
      <Container>
        <Navbar.Toggle aria-controls="menu-principal" />
        <Navbar.Collapse id="menu-principal">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>Inicio</Nav.Link>
            <Nav.Link as={NavLink} to="/productos">Productos</Nav.Link>
            <Nav.Link as={NavLink} to="/contacto">Contáctanos</Nav.Link>
            {/* El link de administración solo se muestra al rol ADMIN */}
            {isAdmin && <Nav.Link as={NavLink} to="/admin/perfumes">Admin</Nav.Link>}
          </Nav>
          <Nav className="align-items-md-center">
            <Nav.Link as={NavLink} to="/carrito" aria-label={`Carrito, ${cantidad} artículos`}>
              🛒 Carrito
              <span className="contador-carro" aria-hidden="true">{cantidad}</span>
            </Nav.Link>
            {isAuthenticated ? (
              <>
                <Navbar.Text className="px-2 text-white">Hola, {user?.nombre}</Navbar.Text>
                <Button variant="outline-light" size="sm" className="ms-md-2 my-2 my-md-0" onClick={cerrarSesion}>
                  Cerrar sesión
                </Button>
              </>
            ) : (
              <Nav.Link as={NavLink} to="/login">Iniciar sesión</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
