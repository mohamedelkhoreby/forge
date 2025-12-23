🚀 Skill Tracker API
A scalable RESTful API built with Node.js, Express, and Sequelize to manage users, skills, and tasks, and calculate skill progress based on task completion.
This project focuses on real-world business logic, clean architecture, and proper relational database design.
✨ Features
👤 User management
🧠 Skill management
🔗 Many-to-Many relationship between Users and Skills
✅ Task management per skill
📊 Automatic skill progress calculation
🧩 Clean separation of concerns (Controllers, Services, Models)
🛡️ Validation & error handling
🗄️ Sequelize ORM with relational database support
Tech Stack
Node.js
Express.js
Sequelize ORM
MySQL / PostgreSQL (or any Sequelize-supported DB)
ES Modules
REST API architecture
src/
│
├── config/
│   └── database.js
│
├── models/
│   ├── user_model.js
│   ├── skill.js
│   ├── task_model.js
│   ├── userSkill_model.js
│   └── index.js
│
├── controllers/
│   ├── task.controller.js
│   └── skill.controller.js
│
├── services/
│   └── services.progress.js
│
├── routes/
│   └── index.js
│
├── app.js
└── server.js

Database Relationships
User ↔ Skill → Many-to-Many (via UserSkill)
Skill → Task → One-to-Many
Progress is calculated based on completed tasks per skill

Skill Progress Logic
Skill progress is calculated as:
(completed tasks / total tasks) * 100
Example:
4 total tasks
2 completed
➡️ Progress = 50%
API Endpoints (Examples)
➕ Create Task
POST /tasks
{
  "title": "Learn Sequelize Associations",
  "skillId": 1
}
✅ Complete Task
PATCH /tasks/:taskId/complete
📈 Get Skill Progress
GET /skills/:skillId/progress
{
  "skillId": "1",
  "progress": 75
}

⚙️ Setup & Installation
1️⃣ Clone the repository
git clone https://github.com/your-username/skill-tracker-api.git
cd skill-tracker-api
2️⃣ Install dependencies
npm install
3️⃣ Configure environment variables
Create a .env file:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=skill_tracker
DB_PORT=3306
NODE_ENV=development
4️⃣ Run the project
npm run dev
