
import { Task } from "../models/Task.js";

export const createTask = async (taskData: { title: string }) => {
  const task = await Task.create(taskData);
  return task;
};

export const updateTask = async (
  id: string,
  updateData: { completed?: boolean; title?: string },
) => {
  const updatedTask = await Task.findByIdAndUpdate(id, updateData, {
    new: true,
  });
  return updatedTask;
};

export const deleteTask = async (id: string) => {
  const deletedTask = await Task.findByIdAndDelete(id);
  return deletedTask;
};

export const getAllTasks = async () => {
  return await Task.find();
};
