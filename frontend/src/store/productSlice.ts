import { createSlice ,createAsyncThunk } from "@reduxjs/toolkit";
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

 interface ProductState  {
    products  : Products[],
    status : "idle" | "loading" | "succeeded" | "failed",
    error : string | null
 }

 const initialState : ProductState = {
    products : [],
    status : "idle",
    error : null
 }


export const fetchProducts = createAsyncThunk('products/fetchProducts',async()=>{
    const response = await fetch("https://fakestoreapi.com/products");
    
    const products = await response.json();
    return products;
}) 

const productSlice = createSlice({
    name : 'productSlice',
    initialState :initialState,
    reducers:{
    },
    extraReducers(builder) {
        builder.addCase(fetchProducts.pending,(state)=>{
            state.status = "loading";
        }).addCase(fetchProducts.fulfilled,(state,action : PayloadAction<Products[]>)=>{
            state.status = "succeeded";
            state.products = action.payload;

        }).addCase(fetchProducts.rejected,(state,action)=>{
            state.status = 'failed';
            state.error = action.error.message ? action.error.message : null;
        })
    },
});

export const {} = productSlice.actions;
export default productSlice.reducer;