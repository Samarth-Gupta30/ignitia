
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import eventRoutes from "./routes/events.js";
import registrationRoutes from "./routes/registrations.js";

import { checkDatabaseConnection, pool } from "./db.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin:
      process.env.CORS_ORIGIN?.split(",") ||
      "http://localhost:5173",
  })
);

app.use(express.json({ limit: "20kb" }));

// Health check
app.get("/api/health", async (_req, res, next) => {
  try {
    await checkDatabaseConnection();

    return res.json({
      ok: true,
      service: "Ignitia API",
      database: "connected",
    });
  } catch (error) {
    next(error);
  }
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);

// Unknown routes
app.use((_req, res) => {
  res.status(404).json({
    error: "API route not found",
  });
});

// Central error handler — keep this after routes
app.use(errorHandler);

const port = Number(process.env.PORT) || 5000;

const server = app.listen(port, () => {
  console.log(`Ignitia API listening on port ${port}`);
});

async function shutdown() {
  console.log("Shutting down Ignitia API...");

  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
