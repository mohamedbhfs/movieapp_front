import React from "react";
import { RefObject } from "react";
import { Dimensions, ScrollView } from "react-native";
import { api } from "../src/api/api";
import EncryptedStorage from "react-native-encrypted-storage";
const {width} = Dimensions.get('screen');
export const Signup = ({data,setShowErrorDialog,scrollref,setTextResultError}:{data:{['First name']:string,['Last name']:string,Email:string,Password:string},setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>,scrollref:RefObject<ScrollView|null>,setTextResultError:React.Dispatch<React.SetStateAction<string|null>>})=>{
    api.post('/user/signup',{
        First_name:data['First name'],
        Last_name:data['Last name'],
        Email:data.Email,
        Password:data.Password,
    }).then((reponse)=>{
        console.log(reponse.data);
        EncryptedStorage.setItem('accessToken',reponse.data.token).then(()=>{
            scrollref.current?.scrollTo({ x: width - 40, animated: true });
            });
    }).catch((err)=>{
        console.log(err);
        console.log(err.response);
        if(err.response.status === 409 && err.response.data.error === 'Email already in use') {
            setTextResultError('Email already in use');
        }
        else {
        setShowErrorDialog(true);
        }
    });
};
