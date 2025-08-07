import EncryptedStorage from 'react-native-encrypted-storage';
import { api } from '../src/api/api';
import dayjs from 'dayjs';
import React from 'react';
import { TicketType } from '../Types/TicketType';

export const GetTickets = async({setTickets,setShowErrorDialog}:{setTickets:React.Dispatch<React.SetStateAction<TicketType[]|null>>,setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>})=>{
    const date = new Date();
    const dateformat = dayjs(date).format('YYYY-MM-DD');
    console.log(dateformat);
    EncryptedStorage.getItem('accessToken').then((access)=>{
        api.get('/ticket/gettickets',{
            headers:{Authorization:access},
            params:{
                date:dateformat,
            },
        }).then((reponse)=>{
            console.log(reponse.data.results);
            setTickets(reponse.data.results);
        }).catch((err)=>{
            console.log(err);
            setShowErrorDialog(true);
        });
    });
};
