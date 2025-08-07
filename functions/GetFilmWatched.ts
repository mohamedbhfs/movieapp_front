import dayjs from 'dayjs';
import { api } from '../src/api/api';
import React from 'react';
import EncryptedStorage from 'react-native-encrypted-storage';
import { AppDispatch } from '../Redux/Store';
import { addMovies } from '../Redux/WatchedMovies';

export const GetFilmWatched = async ({setShowErrorDialog,dispatch,setFirstGet}:{setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>,dispatch:AppDispatch,setFirstGet:React.Dispatch<React.SetStateAction<boolean>>})=>{
    const date = new Date();
    const Today = dayjs(date).format('YYYY-MM-DD');
    EncryptedStorage.getItem('accessToken').then((access)=>{
        api.get('/filmuser/getfilmwatched',{
        params:{
            Today,
            Id_user:4,
            },
        headers:{
            Authorization:access,
        },
        }).then((reponse)=>{
            dispatch(addMovies(reponse.data.results));
            setFirstGet(true);
        }).catch((err)=>{
            console.log(err);
            setShowErrorDialog(true);
        });
    });
};
