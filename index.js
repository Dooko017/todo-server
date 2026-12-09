import express from "express";
import { TODOS } from "./todos.js";

const app = express();

app.use(express.json());

let todos = [...TODOS];

let nextId = 6;

app.get("/", (req, res) => {
  res.send("✅ Todo server ажиллаж байна!");
});
app.get("/todos", (req, res) => {
  res.json(todos);
});

app.post("/todos", (req, res) => {
  const newTodo = req.body;
  if (!newTodo.title) {
    return res.status(404).send("title aa biceerei");
  } else {
    todos.push(newTodo);
    nextId++;
    return res.status(201).json(todos);
  }
});

app.delete("/todos/:id", (req, res) => {
  const deleteId = Number(req.params.id);

  const remainings = todos.filter((todo) => {
    return todo.id !== deleteId;
  });

  if (todos.length === remainings.length) {
    return res.status(404).send("Todo олдсонгүй");
  }

  todos = remainings;

  return res.json(todos);
});

app.put("/todos/:id", (req, res) => {
  const id = Number(req.params.id);

  const updateTodo = todos.find((job) => job.id === id);
  updateTodo.done = !updateTodo.done;

  todos = todos.map((job) => (job.id === id ? updateTodo : job));
  res.status(200).json(todos);
});

app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const found = todos.find((todo) => {
    return todo.id === id;
  });
  if (!found) {
    return res.status(404).send("Хийх ажил олдсонгүй");
  } else {
    return res.json(found);
  }
});

app.listen(4000, () => {
  console.log(`Server: http://localhost:4000`);
});
