import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorMiddleware.js";
import adminRoutes from "./routes/adminRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.locals.startedAt = new Date().toISOString();

app.use(
  cors({
    origin: env.clientOrigin
  })
);
app.use(express.json());

app.get("/api/health", (_request, response) => {
  const readyStateMap = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting"
  };

  response.json({
    status: "ok",
    service: "shopgood-api",
    startedAt: app.locals.startedAt,
    uptimeSeconds: Math.round(process.uptime()),
    runtime: {
      node: process.version,
      environment: process.env.NODE_ENV || "development"
    },
    database: {
      status: readyStateMap[mongoose.connection.readyState] || "unknown",
      configured: Boolean(env.mongoUri)
    }
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
