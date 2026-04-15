const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/todos", require("./routes/todoRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));

mongoose
  .connect("mongodb://127.0.0.1:27017/todo-app")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ Error:", err));

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));