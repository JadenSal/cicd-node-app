const express = require("express");

const app = express();
app.disable("x-powered-by");

const VERSION = process.env.APP_VERSION || "local";
const ENVIRONMENT = process.env.APP_ENV || "local";

app.get("/", (req, res) => {
  res.json({
    message: "Hello from the CI/CD pipeline",
    version: VERSION,
    environment: ENVIRONMENT,
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

module.exports = app;
