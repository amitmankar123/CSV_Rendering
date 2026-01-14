import express from "express";
import cors from "cors";
import uploadRoutes from "./routers/upload.routes.js";
import recordRoutes from "./routers/record.routes.js";
import analyticsRoutes from "./routers/analytics.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/upload", uploadRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/analytics", analyticsRoutes);

app.use(errorMiddleware);

export default app;
