import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: [true, "full name required"],
        unique: [true, "full name  must be unique"]
    },
    userEmail: {
        type: String,
        required: [true, "Email is Required"],
        unique: [true, "Email  must be unique"]
    },
    userPassword:{
        type: String,
        required: [true, "password is required"]
    }
})

const User = mongoose.model('User',userSchema)

export default User;