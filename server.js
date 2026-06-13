const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let todos = [];

// API to get todos
app.get("/api/todos", (req, res) => {
  res.json(todos);
});

// API to add todo
app.post("/api/todos", (req, res) => {
  const todo = {
    id: Date.now(),
    task: req.body.task
  };

  todos.push(todo);
  res.json(todo);
});

// API to delete todo
app.delete("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  todos = todos.filter(todo => todo.id !== id);
  res.json({ message: "Todo deleted" });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});