import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import farmsRoutes from "./routes/farms.routes.js";
import advisoryRoutes from "./routes/advisory.routes.js";
import historyRoutes from "./routes/history.routes.js";
import notificationsRoutes from "./routes/notifications.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();

const frontendOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:5173";
app.use(cors({
  origin: [frontendOrigin, "http://localhost:5173", "http://127.0.0.1:5173"],
  credentials: true
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Health Liveness Check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "AgriAdvisor AI Backend API",
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/farms", farmsRoutes);
app.use("/api/advisory", advisoryRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/notifications", notificationsRoutes);

// Global 404 Route
app.use("/api/*", (req, res) => {
  res.status(404).json({ error: { code: "NOT_FOUND", message: "API route not found" } });
});

// Global Error Handler
app.use(errorHandler);

export default app;
