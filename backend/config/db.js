// config/db.js
import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

// Database configuration with support for Render MySQL service
const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "kiyamid_news",
  connectionLimit: process.env.DB_CONNECTION_LIMIT || 10,
  waitForConnections: true,
  queueLimit: 0
};

// If RENDER_DATABASE_URL is provided (Render specific), parse it
if (process.env.RENDER_DATABASE_URL) {
  try {
    const url = new URL(process.env.RENDER_DATABASE_URL);
    dbConfig.host = url.hostname;
    dbConfig.user = url.username;
    dbConfig.password = url.password;
    dbConfig.database = url.pathname.substring(1); // Remove leading slash
    dbConfig.port = url.port;
  } catch (error) {
    console.error('Error parsing RENDER_DATABASE_URL:', error);
  }
}

const pool = mysql.createPool(dbConfig);

export default pool;
