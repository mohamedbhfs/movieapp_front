import EncryptedStorage from 'react-native-encrypted-storage';
import { api } from '../src/api/api';
import { setPersonalInfos } from '../Redux/PersonalInfosSlice';
import { AppDispatch } from '../Redux/Store';
export const GetPersonalInfos = async({dispatch}:{dispatch:AppDispatch})=>{
    const accessToken = await EncryptedStorage.getItem('accessToken');
    api.get('/user/getpersonalinfos',{
        headers:{
            Authorization:accessToken,
        },
    }).then((reponse)=>{
        console.log(reponse);
        dispatch(setPersonalInfos({
            First_name:reponse.data.First_name,
            Last_name:reponse.data.Last_name,
            Email:reponse.data.Email,
            Image_url:reponse.data.access_url,

        }));
    }).catch((err)=>{
        console.log(err);
    });
};
