import { CLAVE_TOKEN } from '../services/axiosClient';

export const CLAVE_USUARIO = 'perfulandia_usuario';

const sinSesion = { token: null, user: null, isAuthenticated: false };

// Estado inicial: se lee de localStorage para que la sesión siga abierta al recargar (F5)
export function leerSesionGuardada() {
  try {
    const token = localStorage.getItem(CLAVE_TOKEN);
    const user = JSON.parse(localStorage.getItem(CLAVE_USUARIO));
    if (token && user) {
      return { token, user, isAuthenticated: true };
    }
  } catch {
    /* si el JSON está dañado, se parte sin sesión */
  }
  return sinSesion;
}

// Reducer: recibe el estado actual y una acción, y devuelve el estado nuevo (sin modificar el anterior)
export function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN_SUCCESS': {
      const { token, nombre, email, rol } = action.payload;
      return { token, user: { nombre, email, rol }, isAuthenticated: true };
    }
    case 'LOGOUT':
      return sinSesion;
    default:
      return state;
  }
}
