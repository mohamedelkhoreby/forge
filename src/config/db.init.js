import sequelize from "./database.js";

export const initDatabase = async () => {
  await sequelize.authenticate();
  console.log("✅ Database connected");

  if (process.env.NODE_ENV === "development") {
    await sequelize.sync({ alter: true });

    console.log("✅ Models synced");
  }
};
