import { Router } from "express";
import { createUser, getUsers } from "../controllers/user.controller.js";
import { addSkillToUser } from "../controllers/userSkill.controller.js";
const router = Router();

router.post("/", createUser);
router.get("/", getUsers);
router.post("/userskills", addSkillToUser);

export default router;
