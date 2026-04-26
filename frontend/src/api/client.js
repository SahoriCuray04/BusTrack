import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3000/api',
});

// Buses
export const listarBuses = () => API.get('/buses');
export const crearBus = (data) => API.post('/buses', data);

// Reportes
export const registrarReporte = (data) => API.post('/reportes', data);
export const obtenerEstado = () => API.get('/reportes/estado');
export const obtenerHistorial = (id) => API.get(`/reportes/historial/${id}`);