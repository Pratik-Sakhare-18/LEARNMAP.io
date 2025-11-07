import mongoose from "mongoose"

const connectToDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
       if(conn){
        console.log('MongoDB connected successfully');
       }else{
        console.log('MongoDB connection failed');
       }

    } catch (error) {
        console.error(`DB connection error: ${error.message}`);
    }
}

export default connectToDB;