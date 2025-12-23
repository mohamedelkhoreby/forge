import { calculateSkillProgress } from "../services/services.progress.js";
import { Skill, Task } from "../models/index.js";
export const createTask = async (req, res) => {
  try {
    const { title, skillId } = req.body;

    if (!title || !skillId) {
      return res.status(400).json({
        message: "title and skillId are required",
      });
    }

    const skill = await Skill.findByPk(skillId);
    if (!skill) {
      return res.status(404).json({
        message: "Skill not found",
      });
    }

    const task = await Task.create({
      title,
      skillId,
      completed: false,
    });

    return res.status(201).json({
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};
export const getSkillProgress = async (req, res) => {
  const { skillId } = req.params;

  const progress = await calculateSkillProgress(skillId);

  return res.json({ skillId, progress });
};

export const completeTask = async (req, res) => {
  const { taskId } = req.params;

  const task = await Task.findByPk(taskId);
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.completed = true;
  await task.save();

  return res.json({
    message: "Task completed",
    task,
  });
};
