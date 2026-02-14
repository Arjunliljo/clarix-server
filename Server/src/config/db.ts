import mongoose from "mongoose";
import { logger } from "../utils/index.js";


let isConnected = false;

export const connectDB = async (): Promise<void> => {
  if (mongoose.connections[0]?.readyState) {
      isConnected = true;
      return;
  }

  try {
    mongoose.set("strictQuery", true);

    await mongoose.connect(process.env.MONGO_URI as string, {
      dbName: process.env.DB_NAME as string,
      autoIndex: process.env.NODE_ENV !== "production",
      serverSelectionTimeoutMS: 5000, // Fail after 5 seconds if unable to connect
      bufferCommands: false, // Disable Mongoose buffering
    });

    isConnected = true;
    logger.info("✅ MongoDB connected");
  } catch (err) {
    logger.error({ err }, "❌ MongoDB connection failed");


    // Throw error to fail fast (essential for serverless/Vercel)
    throw err;
  }
};

// Graceful shutdown
export const disconnectDB = async (): Promise<void> => {
  if (!isConnected) return;

  await mongoose.connection.close();
  isConnected = false;
  logger.info("🛑 MongoDB disconnected");
};
