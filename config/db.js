import mongoose from 'mongoose'
import colors from 'colors'

export const connectDB =  async () => {
    try{
        const conn =  await mongoose.connect(`mongodb+srv://manindersingh1999:mynameismannu@cluster0.0mdzxec.mongodb.net/crud`)
        console.log(`Connected to mongodb ${conn.connection.host}`.bgGreen)
    }
    catch(error){
        console.log(`Mongodb Error ${error.message}`.bgRed)
    }
}