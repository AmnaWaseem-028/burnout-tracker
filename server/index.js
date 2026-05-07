const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// HOME ROUTE
app.get("/", (req, res) => {
  res.json({ message: "WORKING PERFECT" });
});

// TEST ROUTES
app.get("/time", (req, res) => {
  res.json({ totalTime: 0 });
});

app.get("/tasks", (req, res) => {
  res.json([]);
});

// SERVER START
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});