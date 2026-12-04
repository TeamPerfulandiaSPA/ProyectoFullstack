import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Form, Button, Alert, Card, Spinner } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Reglas de validación: devuelve { campo: mensaje } con los errores encontrados
export function validarLogin({ email, password }) {
  const errores = {};
  if (!email.trim()) errores.email = 'Ingresa tu correo electrónico';
  else if (!EMAIL_REGEX.test(email.trim())) errores.email = 'Ingresa un correo válido, ej: admin@perfulandia.cl';

  if (!password) errores.password = 'Ingresa tu contraseña';
  else if (password.length < 6) errores.password = 'La contraseña debe tener al menos 6 caracteres';
  return errores;
}

export default function LoginPage() {
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [datos, setDatos] = useState({ email: '', password: '' });
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState('');
  const [cargando, setCargando] = useState(false);

  // A dónde ir después del login: la página que quería ver, o el panel si es admin
  const destinoPara = (rol) => location.state?.from || (rol === 'ADMIN' ? '/admin/perfumes' : '/');

  // Si ya inició sesión, no tiene sentido mostrar el login
  if (isAuthenticated) {
    return <Navigate to={destinoPara(user?.rol)} replace />;
  }

  // Componente controlado: cada tecla actualiza el estado
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDatos({ ...datos, [name]: value });
    if (errores[name]) setErrores({ ...errores, [name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();               // evita que el formulario recargue la página
    setErrorServidor('');
    const nuevosErrores = validarLogin(datos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    setCargando(true);
    try {
      const usuario = await login({ email: datos.email.trim(), password: datos.password });
      navigate(destinoPara(usuario.rol), { replace: true });
    } catch (err) {
      setErrorServidor(
        err.response?.data?.message || 'No se pudo conectar con el servidor. ¿Está corriendo el backend?'
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <main>
      <section className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-7 col-lg-5">
          <Card className="shadow-sm">
            <Card.Body className="p-4">
              <h2 className="mb-3 text-center">Iniciar sesión</h2>

              {errorServidor && <Alert variant="danger">{errorServidor}</Alert>}

              <Form onSubmit={handleSubmit} noValidate>
                <Form.Group className="mb-3" controlId="login-email">
                  <Form.Label>Correo electrónico</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Ej: admin@perfulandia.cl"
                    value={datos.email}
                    onChange={handleChange}
                    isInvalid={!!errores.email}
                  />
                  <Form.Control.Feedback type="invalid">{errores.email}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4" controlId="login-password">
                  <Form.Label>Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    autoComplete="current-password"
                    placeholder="Tu contraseña"
                    value={datos.password}
                    onChange={handleChange}
                    isInvalid={!!errores.password}
                  />
                  <Form.Control.Feedback type="invalid">{errores.password}</Form.Control.Feedback>
                </Form.Group>

                <Button type="submit" variant="dark" className="w-100" disabled={cargando}>
                  {cargando ? <Spinner animation="border" size="sm" role="status" /> : 'Ingresar'}
                </Button>
              </Form>

              <p className="text-muted small mt-3 mb-0">
                Cuentas de prueba: admin@perfulandia.cl / Admin123! · cliente@perfulandia.cl / Cliente123!
              </p>
            </Card.Body>
          </Card>
        </div>
      </section>
    </main>
  );
}
