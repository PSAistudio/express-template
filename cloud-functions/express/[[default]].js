/**
 * PSAistudio - Express Cloud Function
 *
 * Handles API requests for the SaaS payment platform.
 * Provides logging middleware and a root endpoint that
 * returns a greeting message from the Cloud Functions runtime.
 */

import express from "express";
const app = express();

// Logging middleware — records each incoming request
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Root route — returns a greeting from the Cloud Functions backend
app.get("/", (req, res) => {
  res.json({ message: "Hello from Express on Cloud Functions!" });
});

// Export the Express app as the Cloud Function handler
export default app;
