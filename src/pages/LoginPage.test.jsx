import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import LoginPage, { validarLogin } from './LoginPage';
import { useAuth } from '../context/AuthContext';

jest.mock('../context/AuthContext', () => ({
  useAuth: jest.fn(),
}));

const mockLogin = jest.fn();

const renderLogin = () =>
  render(
    <MemoryRouter initialEntries={['/login']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin/perfumes" element={<p>Panel de administración</p>} />
      </Routes>
    </MemoryRouter>
  );

describe('LoginPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({ login: mockLogin, isAuthenticated: false, user: null });
  });

  test('los campos tienen label, autocomplete y placeholder', () => {
    renderLogin();

    const email = screen.getByLabelText('Correo electrónico');
    expect(email).toHaveAttribute('autocomplete', 'email');
    expect(email).toHaveAttribute('placeholder', 'Ej: admin@perfulandia.cl');
    expect(screen.getByLabelText('Contraseña')).toHaveAttribute('autocomplete', 'current-password');
  });

  test('con los campos vacíos muestra los errores y no llama a la API', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.click(screen.getByRole('button', { name: 'Ingresar' }));

    expect(screen.getByText('Ingresa tu correo electrónico')).toBeInTheDocument();
    expect(screen.getByText('Ingresa tu contraseña')).toBeInTheDocument();
    expect(mockLogin).not.toHaveBeenCalled();
  });

  test('validarLogin rechaza un correo con formato inválido', () => {
    const errores = validarLogin({ email: 'admin.perfulandia.cl', password: 'Admin123!' });

    expect(errores.email).toMatch(/correo válido/);
    expect(errores.password).toBeUndefined();
  });

  test('login correcto de ADMIN llama a la API y redirige al panel', async () => {
    mockLogin.mockResolvedValue({ rol: 'ADMIN', nombre: 'Admin' });
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText('Correo electrónico'), 'admin@perfulandia.cl');
    await user.type(screen.getByLabelText('Contraseña'), 'Admin123!');
    await user.click(screen.getByRole('button', { name: 'Ingresar' }));

    expect(mockLogin).toHaveBeenCalledWith({ email: 'admin@perfulandia.cl', password: 'Admin123!' });
    expect(await screen.findByText('Panel de administración')).toBeInTheDocument();
  });

  test('credenciales incorrectas muestran el mensaje del backend', async () => {
    mockLogin.mockRejectedValue({ response: { status: 401, data: { message: 'Correo o contraseña incorrectos' } } });
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText('Correo electrónico'), 'admin@perfulandia.cl');
    await user.type(screen.getByLabelText('Contraseña'), 'claveMala');
    await user.click(screen.getByRole('button', { name: 'Ingresar' }));

    await waitFor(() => {
      expect(screen.getByText('Correo o contraseña incorrectos')).toBeInTheDocument();
    });
  });
});
