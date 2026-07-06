import mongoose from "mongoose";
export const mongoDB = ()=>{
  mongoose.connect(process.env.MONGODB_URL)
  try {
    console.log('Database connected');
  } catch (error) {
    console.log('Database not connected yet');
  }
}