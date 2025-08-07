import React from "react";
import { api } from "../src/api/api";
import EncryptedStorage from "react-native-encrypted-storage";

export const UpdatePassword = ({Current_Password,New_Password,setShowErrorDialog,setTextResultError,setShowPasswordUpdatedDialog,setLoading}:{Current_Password:string,New_Password:string,setTextResultError:React.Dispatch<React.SetStateAction<string|null>>,setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>,setShowPasswordUpdatedDialog:React.Dispatch<React.SetStateAction<boolean>>,setLoading:React.Dispatch<React.SetStateAction<boolean>>})=>{
    setLoading(true);
    EncryptedStorage.getItem('accessToken').then((access)=>{
        api.post('/user/updatepassword',{
        Current_Password,
        New_Password,
        id:14,
    },
    {
        headers:{
            Authorization:access,
        },
    }
    ).then(()=>{
        setShowPasswordUpdatedDialog(true);
    }).catch((err)=>{
        if(err.response.status === 400 && err.response.data.error === 'Invalide Password') {
            console.log('true');
            setTextResultError('The current password you entered is incorrect');
        }
        else {
            console.log(err);
            setShowErrorDialog(true);
        }
    });
    }).finally(()=>{
        setLoading(false);
    });
};
