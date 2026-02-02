import { Sequelize } from "sequelize";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath =
  process.env.SQLITE_PATH || path.join(__dirname, "..", "university.db");

export const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: dbPath,
  logging: process.env.DB_LOGGING === "true" ? console.log : false,
});

export async function testConnection() {
  try {
    await sequelize.authenticate();
    return true;
  } catch (err) {
    console.error("Database connection failed:", err.message);
    throw err;
  }
}
