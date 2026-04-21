import mongoose from "mongoose";
import dotenv from 'dotenv'; 

dotenv.config();


const connectDB = () => {
    mongoose.connect(process.env.Mongo_URL)
    .then(()=>{
        console.log("database is connected");
    })
     .catch((error)=>{
        console.log('database is connection error ${error}');
    })
}  
export default connectDB