import axios from 'axios';
import {getEnv} from '../config/env';

const httpClient = axios.create({
  baseURL: getEnv().API_URL,
  timeout: 10000,
});

httpClient.interceptors.response.use(
  response => response,
  error => {
    // TODO: add retry/global error handling
    return Promise.reject(error);
  },
);

export default httpClient;
