import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import 'dotenv/config'
import connectDB from './db/config.js';

const app = express();
const PORT = process.env.PORT || "3173";

//Built in middleware
app.use(express.json());

//third - party middleware
//xss attacks
app.use(helmet());

app.use((err,req,res,next)=>{
    console.error("Error Occured:",err);

    return res.status(500).json({
        message: "Internal Server Error",
        error: err.message
    });
});


const startServer = async()=>{
    try {
        await connectDB();
        app.listen(PORT,(req,res)=>{
            console.log("App is running on PORT : ",PORT);
        })
    } catch (error) {
        console.log("Error occured",error.message)
        //process.exit(1);
    }    
}


startServer();
