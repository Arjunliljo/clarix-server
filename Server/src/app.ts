import { createExpressApp } from "./load/express";
import routes from "./load/routes";
import { notFoundHandler, errorHandler } from "./middlewares/error.middleware";

const app = createExpressApp();


app.use("/api/v1", routes);


app.use(notFoundHandler);
app.use(errorHandler);

export default app;
