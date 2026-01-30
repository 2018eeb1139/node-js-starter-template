import mongoose from "mongoose";

const connectDB = async (mongoURL) => {
  try {
    await mongoose.connect(mongoURL);
    console.log("MongoDB connected successfully".blue);
  } catch (error) {
    console.error("MongoDB Connection error ", error);
  }
};

export default connectDB;
