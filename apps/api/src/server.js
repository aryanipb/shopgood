import mongoose from "mongoose";
import app from "./app.js";
import { env } from "./config/env.js";

async function startServer() {
  try {
    await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 3000
    });
    console.log(`MongoDB connected at ${env.mongoUri}`);
  } catch (error) {
    console.warn("MongoDB connection unavailable. API will run with seed data only.");
  }

  app.listen(env.port, () => {
    console.log(`ShopGood API running on http://localhost:${env.port}`);
  });
}

startServer();

