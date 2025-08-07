import { createSlice } from '@reduxjs/toolkit';
import { PayloadAction } from '@reduxjs/toolkit';
import { WatchedDataType } from '../Types/DataType';
const initialState : WatchedDataType[] = [];
const WatchedMoviesSlice = createSlice(
  {
    name:'WatchedMoviesSlice',
    initialState,
    reducers:{
      addMovie:(state:WatchedDataType[],action:PayloadAction<WatchedDataType>)=>{
         if(state === null){
          return [action.payload];
         }
         else {
          state.push(action.payload);
         }
      },
      addMovies:(state:WatchedDataType[],action:PayloadAction<WatchedDataType[]>)=>{
        return action.payload;
      },
    },
  }
);
export const WatchedMoviesReducers = WatchedMoviesSlice.reducer;
export const {addMovie,addMovies} = WatchedMoviesSlice.actions;
