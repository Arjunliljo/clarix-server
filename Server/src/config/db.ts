import mongoose from "mongoose";
import { logger } from "../utils/index.js";


let isConnected = false;

export const connectDB = async (): Promise<void> => {
  if (isConnected) return;

  try {
    mongoose.set("strictQuery", true);

    await mongoose.connect(process.env.MONGO_URI as string, {
      dbName: process.env.DB_NAME as string,
      autoIndex: process.env.NODE_ENV !== "production",
    });

    isConnected = true;
    logger.info("✅ MongoDB connected");
  } catch (err) {
    logger.error({ err }, "❌ MongoDB connection failed");


    // Retry strategy (useful for container / cloud startup lag)
    setTimeout(connectDB, 5000);
  }
};

// Graceful shutdown
export const disconnectDB = async (): Promise<void> => {
  if (!isConnected) return;

  await mongoose.connection.close();
  isConnected = false;
  logger.info("🛑 MongoDB disconnected");
};
