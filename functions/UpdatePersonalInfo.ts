import React from "react";
import { api } from "../src/api/api";
import EncryptedStorage from "react-native-encrypted-storage";

export const UpdatePersonalInfo = ({First_Name,Last_Name,setShowErrorDialog}:{First_Name:string,Last_Name:string,setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>})=>{
    EncryptedStorage.getItem('accessToken').then((access)=>{
        api.post('/user/updatepersonalinfo',{
        First_Name,
        Last_Name,
        id:4,
        },
        {
        headers:{
            Authorization:access,
        },
        }
        ).catch((err)=>{
                console.log(err);
                setShowErrorDialog(true);
            });
    });
};
