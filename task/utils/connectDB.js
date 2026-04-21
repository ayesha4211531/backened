import mongoose from "mongoose";

const connectDB = () => {
    mongoose.connect("mongodb://admin:password@localhost:27017")
    .then(()=>{
        console.log("mongoose is connected");
    })
     .catch(()=>{
        console.log("database is connection error $(error)");
    })
}  
export default connectDB