import app from "../dist/app.js";
import { connectDB } from "../dist/config/db.js";

// Connect to database on cold start
let isConnected = false;

export default async function handler(req, res) {
  // Connect to database if not already connected
  if (!isConnected) {
    try {
      await connectDB();
      isConnected = true;
    } catch (error) {
      console.error("Database connection error:", error);
      return res.status(500).json({ error: "Database connection failed" });
    }
  }

  // Handle the request with Express app
  return app(req, res);
}
