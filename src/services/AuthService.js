import axiosClient from './axiosClient';

class AuthService {
  // POST /api/auth/login  ->  { token, nombre, email, rol }
  login(credenciales) {
    return axiosClient.post('/auth/login', credenciales);
  }

  // POST /api/auth/logout  ->  el backend borra el token de la base de datos
  logout() {
    return axiosClient.post('/auth/logout');
  }
}

const authService = new AuthService();
export default authService;
