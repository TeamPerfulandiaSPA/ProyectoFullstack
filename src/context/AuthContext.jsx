import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { authReducer, leerSesionGuardada, CLAVE_USUARIO } from './authReducer';
import { CLAVE_TOKEN, registrarCierreSesion } from '../services/axiosClient';
import AuthService from '../services/AuthService';

export const AuthContext = createContext(null);

// Valor por defecto si un componente se usa fuera del AuthProvider (por ejemplo, en un test)
const sinProveedor = {
  user: null,
  token: null,
  isAuthenticated: false,
  isAdmin: false,
  login: async () => {},
  logout: async () => {},
};

export const useAuth = () => useContext(AuthContext) || sinProveedor;

function borrarSesionGuardada() {
  localStorage.removeItem(CLAVE_TOKEN);
  localStorage.removeItem(CLAVE_USUARIO);
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, undefined, leerSesionGuardada);

  // Login: llama al backend, guarda la sesión en localStorage y actualiza el estado global
  const login = useCallback(async (credenciales) => {
    const { data } = await AuthService.login(credenciales);
    localStorage.setItem(CLAVE_TOKEN, data.token);
    localStorage.setItem(CLAVE_USUARIO, JSON.stringify({ nombre: data.nombre, email: data.email, rol: data.rol }));
    dispatch({ type: 'LOGIN_SUCCESS', payload: data });
    return data;
  }, []);

  // Logout: avisa al backend para invalidar el token y limpia todo en el cliente
  const logout = useCallback(async () => {
    try {
      await AuthService.logout();
    } catch {
      /* si el token ya venció en el backend, igual se limpia la sesión local */
    }
    borrarSesionGuardada();
    dispatch({ type: 'LOGOUT' });
  }, []);

  // Si el backend responde 401 en cualquier petición, se cierra la sesión local
  useEffect(() => {
    registrarCierreSesion(() => {
      borrarSesionGuardada();
      dispatch({ type: 'LOGOUT' });
    });
  }, []);

  const valor = useMemo(
    () => ({
      ...state,
      isAdmin: state.user?.rol === 'ADMIN',
      login,
      logout,
    }),
    [state, login, logout]
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
