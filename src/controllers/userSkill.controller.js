import { User, Skill, UserSkill } from "../models/index.js";
export const addSkillToUser = async (req, res) => {
  try {
    const { userId, skillId, proficiencyLevel } = req.body;

    if (!userId || !skillId) {
      return res.status(400).json({
        message: "userId and skillId are required",
      });
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const skill = await Skill.findByPk(skillId);
    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }
    const existing = await UserSkill.findOne({
      where: { userId, skillId },
    });

    if (existing) {
      return res.status(409).json({
        message: "Skill already added to this user",
      });
    }
    const userSkill = await UserSkill.create({
      userId,
      skillId,
      proficiencyLevel,
    });

    return res.status(201).json({
      message: "Skill added to user successfully",
      data: userSkill,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const getUserSkills = async (req, res) => {
  try {
    const userSkills = await UserSkill.findAll();

    return res.status(200).json({
      count: userSkills.length,
      data: userSkills,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};
