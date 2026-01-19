import express, { Application } from "express";
import helmet from "helmet";
import cors  from "cors";
import compression from "compression";
import rateLimit from "express-rate-limit";
import pinoHttp from "pino-http";

import { logger } from "../utils/logger";
import { notFoundHandler, errorHandler } from "../middlewares/error.middleware";

export const createExpressApp = (): Application => {
  const app = express();

  app.use(helmet());

  app.use(
    cors({
      origin: "*",
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    })
  );

  app.use(
    pinoHttp({
      logger,
      autoLogging: true,
    })
  );

  app.use(compression());

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

 
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 200,
      standardHeaders: true,
      legacyHeaders: false,
    })
  );

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
