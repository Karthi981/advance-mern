import { configureStore } from '@reduxjs/toolkit'
import cartSlice from './cartSlice' 
import productSlice from './productSlice' 

const store = configureStore({
    reducer:{
        cart : cartSlice,
        productSlice : productSlice
    }
});

export  {store};

export type RootState =  ReturnType<typeof store.getState>;
export type  AppDispatch = typeof store.dispatch;