import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
export const connectDB = async (req , res)=>{
    try{
        const result = await mongoose.connect(process.env.dbURI);
        console.log(`Database connected successfully on host: ${result.connection.host}`);
    }
    catch(err){
        console.log('Database connection error',err);
    }
};