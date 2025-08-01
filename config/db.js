import mongoose from 'mongoose'

const connectdb = async (url) =>{
    try{
       await mongoose.connect(url)
        console.log("Db connected...")
    }catch(e){
        console.log(e)
    }
}

export default connectdb