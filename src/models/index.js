import sequelize from "../config/database.js";
import User from "./user_model.js";
import Skill from "./skill.js";
import UserSkill from "./userSkill_model.js";
import Task from "./task_model.js";

User.belongsToMany(Skill, {
  through: UserSkill,
  foreignKey: "userId",
});

Skill.belongsToMany(User, {
  through: UserSkill,
  foreignKey: "skillId",
});

// 🔥 المهم هنا
Skill.hasMany(Task, {
  foreignKey: "skillId",
  onDelete: "CASCADE",
});

Task.belongsTo(Skill, {
  foreignKey: "skillId",
});
export { sequelize, User, Skill, UserSkill, Task };
