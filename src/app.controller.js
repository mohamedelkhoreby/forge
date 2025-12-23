import usersRoutes from "./routes/user.routes.js";
import skillsRoutes from "./routes/skills.routes.js";
import taskRoutes from "./routes/task.routes.js";
const bootstrap = (app, express) => {
  app.use(express.json());
  
  app.use("/users", usersRoutes);
  app.use("/skill", skillsRoutes);
  app.use("/skillprogress", taskRoutes);

  app.get("/*dummy", (req, res) => {
    return res.status(404).send("Page not found");
  });
};
export default bootstrap;
