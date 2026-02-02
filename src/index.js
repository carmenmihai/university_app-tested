import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { testConnection } from "./db.js";
import { initModels } from "./models/index.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger.js";

import authRouter from "./routes/auth.js";
import studentsRouter from "./routes/students.js";
import instructorsRouter from "./routes/instructors.js";
import coursesRouter from "./routes/courses.js";
import sectionsRouter from "./routes/sections.js";
import registrationsRouter from "./routes/registrations.js";
import schedulesRouter from "./routes/schedules.js";
import booksRouter from "./routes/books.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Swagger UI and spec
app.use(
  "/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, { explorer: true }),
);
app.get("/docs.json", (req, res) => res.json(swaggerSpec));

app.get("/health", async (req, res) => {
  try {
    await testConnection();
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.use("/auth", authRouter);
app.use("/api/students", studentsRouter);
app.use("/api/instructors", instructorsRouter);
app.use("/api/courses", coursesRouter);
app.use("/api/sections", sectionsRouter);
app.use("/api/registrations", registrationsRouter);
app.use("/api/schedules", schedulesRouter);
app.use("/api/books", booksRouter);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
});

const port = process.env.PORT || 3000;
const sync = process.env.DB_SYNC === "true";

(async () => {
  await initModels({ sync });
  app.listen(port, () => console.log(`University API listening on :${port}`));
})();
