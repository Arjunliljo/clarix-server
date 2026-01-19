import { createExpressApp } from "./load/express";
import routes from "./load/routes";

const app = createExpressApp();


app.use("/api/v1", routes);

export default app;
