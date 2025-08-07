import { configureStore } from '@reduxjs/toolkit';
import { PersonalInfosReducers } from './PersonalInfosSlice';
import { WatchedMoviesReducers } from './WatchedMovies';
const store = configureStore({
    reducer:{
        PersonalInfosReducers,
        WatchedMoviesReducers,
    },
});
export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

