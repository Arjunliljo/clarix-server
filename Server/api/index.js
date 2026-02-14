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
const appPromise = (async () => {
  await initDB();
  const app = await getApp();
  return serverless(app, {
    binary: ['image/*', 'application/pdf']
  });
})();

module.exports = async (req, res) => {
  try {
    const handler = await appPromise;
    return handler(req, res);
  } catch (error) {
    console.error("Critical Serverless Error:", error);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({
      error: "Internal Server Error",
      message: error.message
    }));
  }
};
