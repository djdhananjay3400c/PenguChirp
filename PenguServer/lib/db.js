import mongoose from "mongoose";
export const connectDB = async() =>{
    try{
        mongoose.connection.on('connected',()=>{
            console.log('HEY DJ DJ-PenguChirp DB CONNECTED');
        })
        await mongoose.connect(`${process.env.MONGODB_URI}/PenguChirp`)
    }catch(error){
        console.log(error);
    }
}