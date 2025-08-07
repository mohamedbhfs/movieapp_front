import { api } from './api';
import EncryptedStorage from 'react-native-encrypted-storage';
import RNRestart from 'react-native-restart';
export const InterceptorReponse = ()=>{
    api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      if (
        error.response?.status === 401 &&
        !originalRequest._retry &&
        !originalRequest.url.includes('/user/refresh-token') &&
        !originalRequest.url.includes('/user/verifyrefreshtoken')
      ) {
        console.log('execution de l interceptor');
        originalRequest._retry = true;
        return api.post('/user/refresh-token').then(async(reponse)=>{
          return EncryptedStorage.setItem('accessToken',reponse.data.accessToken).then(()=>{
            console.log('AccessToken',reponse.data.accessToken);
            originalRequest.headers['Authorization'] = reponse.data.accessToken;
            console.log('reexecution de requette');
            return api(originalRequest);
          });
        })
        .catch((err)=>{
          console.log(err);
            RNRestart.Restart();
        });
      }
      return Promise.reject(error);

    }
  );
};
