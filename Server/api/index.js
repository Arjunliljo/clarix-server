const serverless = require("serverless-http");

// Dynamic import for ES modules
let app = null;
let connectDB = null;
let dbConnected = false;

// Initialize database connection
const initDB = async () => {
  if (!dbConnected) {
    try {
      if (!connectDB) {
        const dbModule = await import("../dist/config/db.js");
        connectDB = dbModule.connectDB;
      }
      await connectDB();
      dbConnected = true;
    } catch (error) {
      console.error("Database connection error:", error);
      throw error;
    }
  }
};

// Lazy load the Express app
const getApp = async () => {
  if (!app) {
    const appModule = await import("../dist/app.js");
    app = appModule.default;
  }
  return app;
};

// Create serverless handler
let serverlessHandler = null;
const getServerlessHandler = async () => {
  if (!serverlessHandler) {
    const expressApp = await getApp();
    serverlessHandler = serverless(expressApp, {
      binary: ['image/*', 'application/pdf']
    });
  }
  return serverlessHandler;
};

// Export the handler for Vercel
// Vercel expects either module.exports or export default
async function handler(req, res) {
  try {
    // Initialize database connection
    await initDB();

    // Get serverless handler
    const serverlessFn = await getServerlessHandler();

    // Handle the request
    return serverlessFn(req, res);
  } catch (error) {
    console.error("Handler error:", error);
    if (!res.headersSent) {
      res.status(500).json({
        error: "Internal server error",
        message: error.message
      });
    }
  }
}

module.exports = handler;
