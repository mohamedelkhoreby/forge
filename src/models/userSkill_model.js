import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import User from "./user_model.js";
import Skill from "./skill.js";

const UserSkill = sequelize.define(
  "UserSkill",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    skillId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Skill,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    proficiencyLevel: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "user_skills",
    timestamps: false,
  }
);

export default UserSkill;
