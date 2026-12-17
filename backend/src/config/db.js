import mongoose from "mongoose"
import ENV from "./env.js"


const connectDB = async()=> {

  if (!ENV.Mongo_URL) {
    throw new Error("MONGODB_URI is not configured");
  }
  await mongoose.connect(ENV.Mongo_URL);
  console.log("MongoDB connected");
}


export default connectDB