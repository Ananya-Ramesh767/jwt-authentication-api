import mongoose from "mongoose";
import { config } from "../config/index.js";

export const connectDB = async () => {
  try {
    await mongoose.connect(config.client.MONGOOSE_URL);
    console.log("MongoDB connected");
  } catch (error) {
    console.log("Failed to connect to MongoDB");
  }
};
