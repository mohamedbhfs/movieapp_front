import React from 'react';
import { api } from '../src/api/api';

export const GetCategories = async({Id_film,setCategories,setShowErrorDialog}:{Id_film:number,setCategories:React.Dispatch<React.SetStateAction<{Name:string}[]|null>>,setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>})=>{
    api.get('film/getcategories',{
        params:{
            Id_film,
        },
    }).then((reponse)=>{
        setCategories(reponse.data.results);
    })
.catch(()=>{
    setShowErrorDialog(true);
});
};
