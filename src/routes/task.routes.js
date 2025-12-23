import { Router } from "express";
import {
  getSkillProgress,
  createTask,
  completeTask,
} from "../controllers/task.controller.js";
const router = Router();

router.get("/:skillId", getSkillProgress);
router.post("/tasks", createTask);
router.patch("/tasks/:taskId/complete",completeTask);
export default router;
