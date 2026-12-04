import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import { useAuth } from '../context/AuthContext';

// Mock del hook de sesión: así controlamos si hay usuario y con qué rol
jest.mock('../context/AuthContext', () => ({
  useAuth: jest.fn(),
}));

const renderRutaAdmin = () =>
  render(
    <MemoryRouter initialEntries={['/admin']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route
          path="/admin"
          element={
            <ProtectedRoute rol="ADMIN">
              <p>Panel de administración</p>
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<p>Página de login</p>} />
      </Routes>
    </MemoryRouter>
  );

describe('ProtectedRoute', () => {
  test('sin sesión redirige a /login', () => {
    useAuth.mockReturnValue({ isAuthenticated: false, user: null });

    renderRutaAdmin();

    expect(screen.getByText('Página de login')).toBeInTheDocument();
    expect(screen.queryByText('Panel de administración')).not.toBeInTheDocument();
  });

  test('un CLIENTE no puede entrar a una ruta de ADMIN', () => {
    useAuth.mockReturnValue({ isAuthenticated: true, user: { rol: 'CLIENTE' } });

    renderRutaAdmin();

    expect(screen.getByRole('alert')).toHaveTextContent('Acceso denegado');
    expect(screen.queryByText('Panel de administración')).not.toBeInTheDocument();
  });

  test('un ADMIN con sesión ve la página protegida', () => {
    useAuth.mockReturnValue({ isAuthenticated: true, user: { rol: 'ADMIN' } });

    renderRutaAdmin();

    expect(screen.getByText('Panel de administración')).toBeInTheDocument();
  });
});
