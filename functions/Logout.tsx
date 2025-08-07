import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import { api } from '../src/api/api';
import EncryptedStorage from 'react-native-encrypted-storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
type props ={
    setLoading:React.Dispatch<React.SetStateAction<boolean>>,
    setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>,
    navigation:NativeStackNavigationProp<ParametreScreen,'Setting'>,
    setVisibleModalLogout:React.Dispatch<React.SetStateAction<boolean>>,
}
export const Logout = async({setLoading,setShowErrorDialog,navigation,setVisibleModalLogout}:props)=>{
    setLoading(true);
    try {
        const allkeys = await AsyncStorage.getAllKeys();
        const keysTodelete = allkeys.filter((key)=>key !== 'isFirstAccessToApp' && key !== 'fcmToken');
        await AsyncStorage.multiRemove(keysTodelete);
        const acessToken = await EncryptedStorage.getItem('accessToken');
        const fcmToken = await AsyncStorage.getItem('fcmToken');
        api.post('/user/deconnecter',{fcmToken:fcmToken},{
            headers:{
                Authorization:acessToken,
            },
        }).then(()=>{
            setLoading(false);
            setVisibleModalLogout(false);
            GoogleSignin.signOut().then(()=>navigation.reset({
                index:0,
                routes:[{name:'Login'}],
            }));
        }).catch((err)=>{
            console.log(err);
            setLoading(false);
            setVisibleModalLogout(false);
            setTimeout(() => {
                setShowErrorDialog(true);
            }, 2000);
        });
    }
    catch(err){
        console.log(err);
        setLoading(false);
        setShowErrorDialog(true);
    }
};