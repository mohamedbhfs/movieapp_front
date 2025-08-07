import { createSlice } from '@reduxjs/toolkit';
import { PayloadAction } from '@reduxjs/toolkit';
const initialState : {First_name:string,Last_name:string,Email:string,Image_url:string} = {First_name:'',Last_name:'',Image_url:'',Email:''};
const PersonalInfosSlice = createSlice(
    {
        name:'PersonalInfoSlice',
        initialState,
        reducers:{
            setImage :(state,action:PayloadAction<string>)=>{
                state.Image_url = action.payload;
            },
            setInfos : (state,action:PayloadAction<{First_name:string,Last_name:string,Email:string}>)=>{
                state.First_name = action.payload.First_name;
                state.Last_name = action.payload.Last_name;
                state.Email = action.payload.Email;
            },
            setPersonalInfos:(_,action:PayloadAction<{First_name:string,Last_name:string,Email:string,Image_url:string}>)=>{
                return action.payload;
            },
        },
    }
);
export const PersonalInfosReducers = PersonalInfosSlice.reducer;
export const {setImage} = PersonalInfosSlice.actions;
export const {setInfos} = PersonalInfosSlice.actions;
export const {setPersonalInfos} = PersonalInfosSlice.actions;
