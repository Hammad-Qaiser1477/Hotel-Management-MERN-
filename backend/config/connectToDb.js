import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config()
const connectToDb = async () =>{
    try {
        await mongoose.connect(process.env.DB_URL)
        console.log("Connect to Db Successfully")
    } catch (err) {
        console.log("Db Connection failed",err)
        
    }
}
export default connectToDb