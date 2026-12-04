import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MenuPrincipal } from './MenuPrincipal';
import { useAuth } from '../context/AuthContext';

jest.mock('../context/AuthContext', () => ({
  useAuth: jest.fn(),
}));

const renderMenu = () =>
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <MenuPrincipal />
    </MemoryRouter>
  );

describe('MenuPrincipal según la sesión', () => {
  test('sin sesión muestra "Iniciar sesión" y oculta Admin', () => {
    useAuth.mockReturnValue({ isAuthenticated: false, isAdmin: false, user: null, logout: jest.fn() });

    renderMenu();

    expect(screen.getByRole('link', { name: 'Iniciar sesión' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Admin' })).not.toBeInTheDocument();
  });

  test('un ADMIN ve el link Admin, su nombre y el botón para cerrar sesión', () => {
    useAuth.mockReturnValue({
      isAuthenticated: true,
      isAdmin: true,
      user: { nombre: 'Admin Perfulandia', rol: 'ADMIN' },
      logout: jest.fn(),
    });

    renderMenu();

    expect(screen.getByRole('link', { name: 'Admin' })).toHaveAttribute('href', '/admin/perfumes');
    expect(screen.getByText('Hola, Admin Perfulandia')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cerrar sesión' })).toBeInTheDocument();
  });
});
