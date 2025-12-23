import express from "express";
import dotenv from "dotenv";
import { initDatabase } from "./src/config/db.init.js";
import bootstrap from "./src/app.controller.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

bootstrap(app, express);

const startServer = async () => {
  try {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Startup error:", error);
  }
};

await initDatabase();

startServer();
