import mongoose from 'mongoose'
import { type } from 'os'

const schema = new mongoose.Schema({
    name : {
        type:String,
        required:true,
        trim:true,
        unique:[true,{message : " username alredy exist"}]
    },
    email:{
        type:String,
        required:true,
        trim:true,
        min :[12 , {message : 'invalid email'}],
        unique:[true,{message : " email alredy exist"}]
    },
    password:{
        type:String,
        required:true,
        minlength :[5,"password should be 5 char"]
    }
})

const usermodel = mongoose.model("user",schema)

export default usermodel