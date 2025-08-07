import React from 'react';
import { api } from '../src/api/api';
import qs from 'qs';
import { DataType } from '../Types/DataType';
import EncryptedStorage from 'react-native-encrypted-storage';
export const FindMovies = async ({setShowErrorDialog,Categories,Times,Durations,setData}:{setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>,Categories:string[],Times:number[],Durations:number[],setData:React.Dispatch<React.SetStateAction<DataType|null>>})=>{
    console.log('debut find movie');
    EncryptedStorage.getItem('accessToken').then((access)=>{
        api.get('/film/findfilm',{
        params:{
            Categories,
            Times,
            Durations,
        },
        headers:{
            Authorization:access,
        },
        paramsSerializer:params=>qs.stringify(params,{arrayFormat:'repeat'}),
    })
    .then((reponse)=>{
        setData(reponse.data.results);
    }).catch((err)=>{
        console.log(err);
        setShowErrorDialog(true);
    });
    });
};
