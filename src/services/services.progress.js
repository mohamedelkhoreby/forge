import { Skill, Task } from "../models/index.js";

export const calculateSkillProgress = async (skillId) => {
  const tasks = await Task.findAll({
    where: { skillId },
  });

  if (tasks.length === 0) return 0;

  const completed = tasks.filter(t => t.completed).length;

  return Math.round((completed / tasks.length) * 100);
};


