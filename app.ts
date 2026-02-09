import express from "express";

// import { toNodeHandler } from "better-auth/node";
import dotenv from "dotenv";
import helmet from "helmet";

import rateLimit from "express-rate-limit";

// Local Imports
import routes from "./routes/index";
// import { auth, getAllowedOrigins } from "./config/auth.js";

// inject ENVs
dotenv.config();

// Initialize app
const app = express();

// Security middleware
app.use(helmet());

// Rate limiting middleware
app.use(
  rateLimit({
    windowMs: 10 * 60 * 1000, // 10 minutes
    max: 500, // limit each IP to 500 requests per windowMs
  }),
);

// CORS configuration
// const corsOptions = {
//   origin: getAllowedOrigins(),
//   credentials: true,
//   methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
// };
// app.use(cors(corsOptions));

// Logging middleware
// app.use(morgan("combined"));

// Cookie parser
// app.use(cookieParser());

// BETTER AUTH HANDLER - MUST BE BEFORE JSON PARSERS
// app.all("/api/auth/{*any}", toNodeHandler(auth));

// Parse JSON request body
app.use(express.json({ limit: "1mb" }));

// Parse urlencoded request body
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// API routes
// Main entry point routes
app.use("/v1", routes);

// Health check endpoint
app.get("/health", (_req, res) => {
  const time = new Date().toLocaleTimeString();
  res.status(200).json({ status: "ok", time });
});

// 404 Handler for unknown routes
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

export default app;
