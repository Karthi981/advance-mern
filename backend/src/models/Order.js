import mongoose from "mongoose";


const orderSchma = new mongoose.Schema({
    customerDetails:{
    email: { type: String, required: true, unique: true, lowercase: true },
    full_name:{type:String, required : true},
    city:{type:String, required: true},
    },
    amount :{type:Number, required: true},
    orderDate : {type: Date,required: true},
    idempotencyKey : {type:String, required : true},
    product_id : {
        type : mongoose.isValidObjectId
    }
});

const Order = mongoose.model("orders",orderSchma);

export default Order;