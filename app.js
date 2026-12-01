const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes.js");
const authRoutes = require("./routes/authRoutes.js");

const app = express();

// Global Middlewares
app.use(cors());
app.use(express.json()); // Parses incoming JSON request bodies

// Health Check Route
app.get("/", (req, res) => {
  res.json({ message: "API is running..." });
});

// Mount Entity Routes
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

module.exports = app;
