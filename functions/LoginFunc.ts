import EncryptedStorage from 'react-native-encrypted-storage';
import { api } from '../src/api/api';
import { ParametreScreen } from '../Types/ParametreScreen';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
export const LoginFunc = ({data,setTextResultError,setShowErrorDialog,navigation,setLoading}:{data:{Email:string,Password:string},setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>,setTextResultError:React.Dispatch<React.SetStateAction<string|null>>,navigation:NativeStackNavigationProp<ParametreScreen>,setLoading:React.Dispatch<React.SetStateAction<boolean>>})=>{
    api.post('/user/login',{
        Email:data.Email,
        Password:data.Password,
    }).then((reponse)=>{
         EncryptedStorage.setItem('accessToken',reponse.data.token).then(()=>{
                navigation.reset({
                    index:0,
                    routes:[{name:'MainTabs'}],
                });
            }).catch((err)=>{
                console.log(err);
            });
    }).catch((err)=>{
        if(err.response.statut !== 400) {
            setTextResultError(err.response.data.error);
        }
        else {
            setShowErrorDialog(true);
        }
    }).finally(()=>setLoading(false));
};
