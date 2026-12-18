import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";


export interface Products {
    id: number,
    title: string,
    price: number,
    description: string,
    category: string,
    image: string,
    rating: {
      rate: number,
      count: number
    },
    quantity? : number
 }

 export interface CartState  {
    products : Products[]
 }

 const initialState : CartState = {
    products : []
 }

const cartSlice = createSlice({
    name : 'cart',
    initialState :initialState,
    reducers:{
        addProduct: (state,action : PayloadAction<Products>) =>{
            
        },

        deleteProductByID : (state,action : PayloadAction<number>) =>{

        },
    }
});

export const {addProduct , deleteProductByID} = cartSlice.actions;
export default cartSlice.reducer;