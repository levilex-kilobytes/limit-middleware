import express from "express";

import rateLimiterRoutes from "./routes/rateLimiterRoutes";

const app = express();

app.use(express.json());

app.use("/", rateLimiterRoutes);

export default app;
