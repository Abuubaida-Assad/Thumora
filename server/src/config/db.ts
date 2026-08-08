import mongoose from "mongoose";
import { config } from "./env.js";

export async function connectDB(): Promise<void> {
  try {
    const conn = await mongoose.connect(config.mongodbUri);
    console.log(`Database Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }

  mongoose.connection.on("error", (err) => {
    console.error("MongoDB connection error:", err);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected. Attempting to reconnect...");
  });
}

export async function disconnectDB(): Promise<void> {
  await mongoose.disconnect();
  console.log("Database disconnected");
}
