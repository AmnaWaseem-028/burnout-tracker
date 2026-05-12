const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];
let totalTime = 0;

app.get("/", (req, res) => {
  res.json({ message: "WORKING PERFECT" });
});

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/tasks", (req, res) => {
  console.log("BODY:", req.body);

  const task = {
    id: Date.now(),
    title: req.body.title
  };

  tasks.push(task);

  res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  tasks = tasks.filter(t => t.id !== id);
  res.json({ message: "Deleted" });
});

app.get("/time", (req, res) => {
  res.json({ totalTime });
});

app.post("/time", (req, res) => {
  totalTime = req.body.time;
  res.json({ totalTime });
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});