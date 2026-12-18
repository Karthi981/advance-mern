import mongoose from "mongoose";


const productSchema = new mongoose.Schema({
    
});

const Product = mongoose.model("orders",productSchema);

export default Product;