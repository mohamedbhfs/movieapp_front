import axios from 'axios';
export const api = axios.create({
  baseURL: 'http://10.77.93.103:3000',
  withCredentials: true,
});
