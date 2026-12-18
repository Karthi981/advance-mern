import express from 'express'
import cors from 'cors'
import helmet from 'helmet'

const app = express();

//Built in middleware
app.use(express.json());

//third - party middleware
app.use(helmet());


app.use((err,req,res,next)=>{
    console.error("Error Occured:",err);

    return res.status(500).json({
        message: "Internal Server Error",
        error: err.message
    })
});


const startServer = async()=>{
    try {
        await 
    } catch (error) {
        
    }    
}
