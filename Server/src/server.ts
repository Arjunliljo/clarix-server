import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";

import { connectDB, disconnectDB } from "./config/db.js";
import { logger } from "./utils/logger.js";

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(process.env.PORT, () => {
      logger.info(`🚀 Server running on port ${process.env.PORT}`);
    });


    const shutdown = async (signal: string) => {
      logger.warn(`${signal} received — shutting down...`);
      await disconnectDB();

      server.close(() => {
        logger.info("🛑 Server closed");
        process.exit(0);
      });
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));
  } catch (err) {
    logger.error({ err }, "❌ Server startup failed");
    process.exit(1);
  }
};

startServer();
