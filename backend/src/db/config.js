import mongoose from 'mongoose'
import 'dotenv/config'

const DATABASE_URI = process.env.DATABASE_URI || "";

const connectDB = async() =>{
    if(!DATABASE_URI || DATABASE_URI.trim() === ""){
        throw new Error("Database URI is not configured properly");
    }

    await mongoose.connect(DATABASE_URI);
    console.log("DATABASE IS CONNECTED!");
}

export default connectDB;