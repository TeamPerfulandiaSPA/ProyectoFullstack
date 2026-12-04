import { authReducer, leerSesionGuardada, CLAVE_USUARIO } from './authReducer';
import { CLAVE_TOKEN } from '../services/axiosClient';

describe('authReducer (estado de la sesión)', () => {
  const sinSesion = { token: null, user: null, isAuthenticated: false };

  beforeEach(() => localStorage.clear());

  test('LOGIN_SUCCESS guarda el token y los datos del usuario', () => {
    const nuevo = authReducer(sinSesion, {
      type: 'LOGIN_SUCCESS',
      payload: { token: 'abc-123', nombre: 'Admin', email: 'admin@perfulandia.cl', rol: 'ADMIN' },
    });

    expect(nuevo).toEqual({
      token: 'abc-123',
      user: { nombre: 'Admin', email: 'admin@perfulandia.cl', rol: 'ADMIN' },
      isAuthenticated: true,
    });
  });

  test('LOGOUT deja la sesión vacía', () => {
    const conSesion = { token: 'abc', user: { rol: 'ADMIN' }, isAuthenticated: true };

    expect(authReducer(conSesion, { type: 'LOGOUT' })).toEqual(sinSesion);
  });

  test('al recargar la página, la sesión se recupera desde localStorage', () => {
    localStorage.setItem(CLAVE_TOKEN, 'token-guardado');
    localStorage.setItem(CLAVE_USUARIO, JSON.stringify({ nombre: 'Cliente', rol: 'CLIENTE' }));

    const sesion = leerSesionGuardada();

    expect(sesion.isAuthenticated).toBe(true);
    expect(sesion.user.rol).toBe('CLIENTE');
  });
});
