import { agregarToken, manejarError, registrarCierreSesion, CLAVE_TOKEN } from './axiosClient';

describe('axiosClient (interceptores)', () => {
  beforeEach(() => localStorage.clear());

  test('agrega el header Authorization cuando hay token guardado', () => {
    localStorage.setItem(CLAVE_TOKEN, 'mi-token');

    const config = agregarToken({ headers: {} });

    expect(config.headers.Authorization).toBe('Bearer mi-token');
  });

  test('no agrega Authorization si no hay sesión', () => {
    const config = agregarToken({ headers: {} });

    expect(config.headers.Authorization).toBeUndefined();
  });

  test('ante un 401 del backend cierra la sesión', async () => {
    const cerrarSesion = jest.fn();
    registrarCierreSesion(cerrarSesion);
    const error = { config: { url: '/perfumes/1' }, response: { status: 401 } };

    await expect(manejarError(error)).rejects.toBe(error);
    expect(cerrarSesion).toHaveBeenCalledTimes(1);
  });
});
