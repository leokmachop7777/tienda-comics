import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api', // La URL de tu backend
  headers: {
    'Content-Type': 'application/json'
  }
});

export default apiClient;