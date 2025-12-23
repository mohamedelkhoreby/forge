import { Router } from "express";
import { createSkill, getSkills } from "../controllers/skills.controller.js";

const router = Router();

router.post("/", createSkill);
router.get("/", getSkills);

export default router;
