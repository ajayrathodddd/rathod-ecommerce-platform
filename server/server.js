require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("node:path");
const connectDatabase = require("./config/db");
const { handleError, notFound } = require("./middleware/errors");
const { uploadsDirectory } = require("./middleware/upload");

const app = express();
const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS."));
  },
}));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/images", express.static(uploadsDirectory));
app.use(
  "/images",
  express.static(path.resolve(__dirname, "..", "backend", "ecommerce", "project", "static", "images"))
);

app.get("/health", (req, res) => {
  res.json({ status: "ok", database: require("mongoose").connection.readyState === 1 ? "connected" : "disconnected" });
});
app.use("/api", require("./routes/authRoutes"));
app.use("/api", require("./routes/productRoutes"));
app.use("/api", require("./routes/orderRoutes"));
app.use("/api", require("./routes/userRoutes"));
app.use(notFound);
app.use(handleError);

const port = Number(process.env.PORT) || 5000;

if (require.main === module) {
  if (!process.env.JWT_SECRET) {
    console.error("Unable to start API: JWT_SECRET must be set.");
    process.exitCode = 1;
  } else connectDatabase()
    .then(() => app.listen(port, () => console.log(`API listening on port ${port}.`)))
    .catch((error) => {
      console.error("Unable to start API:", error.message);
      process.exitCode = 1;
    });
}

module.exports = app;
