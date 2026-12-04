import axiosClient from './axiosClient';

// Ruta relativa: la base (http://localhost:8080/api) está en axiosClient
export const BASE_URL = '/perfumes';

class PerfumeService {
  getAllPerfumes() {
    return axiosClient.get(BASE_URL);
  }

  getPerfumeById(id) {
    return axiosClient.get(`${BASE_URL}/${id}`);
  }

  // POST, PUT y DELETE llevan el token (lo agrega el interceptor) y requieren rol ADMIN
  createPerfume(perfume) {
    return axiosClient.post(BASE_URL, perfume);
  }

  updatePerfume(id, perfume) {
    return axiosClient.put(`${BASE_URL}/${id}`, perfume);
  }

  deletePerfume(id) {
    return axiosClient.delete(`${BASE_URL}/${id}`);
  }
}

const perfumeService = new PerfumeService();
export default perfumeService;
