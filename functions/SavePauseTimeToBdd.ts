import { RefObject } from 'react';
import dayjs from 'dayjs';
import { api } from '../src/api/api';
import EncryptedStorage from 'react-native-encrypted-storage';
import { DataTuple } from '../Types/DataType';
import { AppDispatch } from '../Redux/Store';
import { addMovie } from '../Redux/WatchedMovies';
export const SavePauseTimeToDB = async (seconds: number,LastTimeSavedBdd:RefObject<number>,Info:DataTuple,dispatch:AppDispatch) => {
  // Ne sauvegarde que si au moins 10 secondes ont passé depuis la dernière sauvegarde
  if (seconds - LastTimeSavedBdd!.current < 10){ return;}
  LastTimeSavedBdd.current = seconds;
  const formattedDate = dayjs(new Date()).format('YYYY-MM-DD');
  EncryptedStorage.getItem('accessToken').then((access)=>{
    api.post('/filmuser/updatemovieuser',
      {Id_user:4,Id_film:Info.id,Date_Watch:formattedDate,Pause_Time:seconds},
      {
        headers:{
          Authorization:access,
        },
      }
    )
  .then((reponse)=>{
    console.log(reponse.data);
    dispatch(addMovie({id:Info.id,Name:Info.Name,Image_uri:Info.Image_uri,Video_uri:Info.Video_uri,Duration:Info.Duration,Release_date:Info.Release_date,Actors:[],Categories:Info.Categories,Synopses:Info.Synopses,Today:true,Pausetime:seconds}));
  });
  });
};
