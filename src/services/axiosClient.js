import axios from 'axios';

export const API_URL = 'http://localhost:8080/api';
export const CLAVE_TOKEN = 'perfulandia_token';

// Cliente único para toda la app: la URL base se escribe en un solo lugar
const axiosClient = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Función que se llama cuando el backend responde 401 (la registra el AuthContext)
let alExpirarSesion = () => {};
export function registrarCierreSesion(fn) {
  alExpirarSesion = fn;
}

// Interceptor de PETICIÓN: antes de cada llamada agrega "Authorization: Bearer <token>"
export function agregarToken(config) {
  const token = localStorage.getItem(CLAVE_TOKEN);
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}

// Interceptor de RESPUESTA: si el backend dice 401 (token vencido o inválido), se cierra la sesión
export function manejarError(error) {
  const esLogin = error.config?.url?.includes('/auth/login');
  if (error.response?.status === 401 && !esLogin) {
    alExpirarSesion();
  }
  return Promise.reject(error);
}

axiosClient.interceptors.request.use(agregarToken);
axiosClient.interceptors.response.use((response) => response, manejarError);

export default axiosClient;
