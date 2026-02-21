import { Router } from "express";
import * as TaskService from "../services/taskService.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const newTask = await TaskService.createTask(req.body);

    res.status(201).json(newTask);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedTask = TaskService.updateTask(id, req.body);

    if (!updatedTask) {
      return res.status(494).json({ message: "Task not found" });
    }

    res.json(updatedTask);
  } catch {
    res.status(400).json({ mesage: "invalid ID format of data" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const task = await TaskService.deleteTask(id);

    if (!task) {
      return res
        .status(404)
        .json({ message: "Task not found, nothing to delete" });
    }

    res
      .status(200)
      .json({ message: "Task deleted successfully", deletedTask: task });
  } catch (error: any) {
    res.status(400).json({ message: "Invalid ID format" });
  }
});

export default router;
