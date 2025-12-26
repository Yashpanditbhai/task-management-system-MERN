const express = require("express");
const cors = require("cors");
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/auth.routes");
const taskRoutes = require("./routes/task.routes");

app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);


// Health check
app.get("/", (req, res) => {
  res.send("API is running...");
});
console.log("hello");

module.exports = app;
