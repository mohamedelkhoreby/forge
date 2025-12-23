import { Skill } from "../models/index.js";

export const createSkill = async (req, res) => {
  try {
    const { name, category } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Skill name is required",
      });
    }

    const existing = await Skill.findOne({ where: { name } });
    if (existing) {
      return res.status(409).json({
        message: "Skill already exists",
      });
    }

    const skill = await Skill.create({ name, category });

    return res.status(201).json({
      message: "Skill created successfully",
      data: skill,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const getSkills = async (req, res) => {
  try {
    const skills = await Skill.findAll();

    return res.status(200).json({
      count: skills.length,
      data: skills,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};
