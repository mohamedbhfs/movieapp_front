import { GoogleSignin ,statusCodes} from '@react-native-google-signin/google-signin';
import { api } from '../src/api/api';
import React from 'react';
import EncryptedStorage  from 'react-native-encrypted-storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
export const AuthEmail = async ({setShowErrorDialog,navigation}:{setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>,navigation:NativeStackNavigationProp<ParametreScreen>}) => {
try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    if(userInfo.data){
    api.post('/user/authemail',{idToken:userInfo.data?.idToken}).then((reponse)=>{
          EncryptedStorage.setItem('accessToken',reponse.data.token)
          .then(()=>{
            if(reponse.data.msg === 'User Existe') {
                navigation.reset({
                  index:0,
                  routes:[{name:'MainTabs'}],
                });
            }
            else {navigation.navigate('Signup',{Created:true});}
          }).catch(()=>{
            setShowErrorDialog(true);
          });
    }).catch((error) => {
      console.log(error);
      setShowErrorDialog(true);
    });
}
} catch (error: any) {
    if (error.code === statusCodes.SIGN_IN_CANCELLED) {
    console.log('Annulé par l’utilisateur');
    } else if (error.code === statusCodes.IN_PROGRESS) {
    console.log('Connexion en cours');
    } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
    console.log('Play Services non disponibles');
    } else {
      console.log(error);
      setShowErrorDialog(true);
    }
}
};
