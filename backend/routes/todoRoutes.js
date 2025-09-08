import express from "express";
import {
  addTodo,
  getTodo,
  UpdateTodo,
  DeleteTodo,
} from "../controller/todoController.js";
const router = express.Router();

// Create a new todo
router.post("/todos", addTodo);

// Get all todos
router.get("/todos", getTodo);

// Update todo
router.put("/todos/:id", UpdateTodo);

// Delete todo
router.delete("/todos/:id", DeleteTodo);

export default router;
