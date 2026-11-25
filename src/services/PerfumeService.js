import axios from 'axios';

export const BASE_URL = 'http://localhost:8080/api/perfumes';

class PerfumeService {
  getAllPerfumes() {
    return axios.get(BASE_URL);
  }

  getPerfumeById(id) {
    return axios.get(`${BASE_URL}/${id}`);
  }

  createPerfume(perfume) {
    return axios.post(BASE_URL, perfume);
  }

  updatePerfume(id, perfume) {
    return axios.put(`${BASE_URL}/${id}`, perfume);
  }

  deletePerfume(id) {
    return axios.delete(`${BASE_URL}/${id}`);
  }
}

export default new PerfumeService();
