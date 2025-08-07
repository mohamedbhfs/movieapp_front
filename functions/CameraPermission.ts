import { check, request, PERMISSIONS, RESULTS, openSettings } from 'react-native-permissions';
import { Platform } from 'react-native';

export const CameraPermission = async () => {
  const permission = Platform.select({
    ios: PERMISSIONS.IOS.CAMERA,
    android: PERMISSIONS.ANDROID.CAMERA,
  });
  const result = await check(permission!);
  switch (result) {
    case RESULTS.UNAVAILABLE:
      console.log('La caméra n’est pas disponible sur cet appareil');
      return false;
    case RESULTS.DENIED:
      const requestResult = await request(permission!);
      if(requestResult !== RESULTS.GRANTED) console.log('refuse directement par le user');
      return requestResult === RESULTS.GRANTED;
    case RESULTS.LIMITED:
      console.log('Accès limité');
      return true;
    case RESULTS.GRANTED:
      return true;
    case RESULTS.BLOCKED:
      console.log('camera blocke');
      openSettings(); // facultatif : rediriger l’utilisateur
      return false;
  }
};
