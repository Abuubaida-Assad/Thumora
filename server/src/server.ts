import "dotenv/config";
import app from "./app.js";
import { config } from "./config/env.js";
import { connectDB, disconnectDB } from "./config/db.js";

process.on("uncaughtException", (err) => {
  console.error("UNCAUGHT EXCEPTION! Shutting down...");
  console.error(err.name, err.message);
  process.exit(1);
});

async function start(): Promise<void> {
  await connectDB();

  const server = app.listen(config.port, () => {
    console.log(`Server running on http://localhost:${config.port}`);
  });

  const shutdown = async () => {
    console.log("\nShutting down gracefully...");
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });

    setTimeout(() => {
      console.error("Forced shutdown after timeout");
      process.exit(1);
    }, 10000);
  };

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);

  process.on("unhandledRejection", (reason: unknown) => {
    console.error("UNHANDLED REJECTION! Shutting down...");
    console.error(reason);
    server.close(async () => {
      await disconnectDB();
      process.exit(1);
    });
  });
}

start();
