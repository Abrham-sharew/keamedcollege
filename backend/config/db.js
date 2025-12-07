// config/db.js
import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

// Database configuration with support for Vercel MySQL service
const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "kiyamid_news",
  connectionLimit: process.env.DB_CONNECTION_LIMIT || 10,
  waitForConnections: true,
  queueLimit: 0
};

// If VERCEL_ENV is provided, use Vercel-specific configuration
if (process.env.VERCEL_ENV) {
  // Vercel provides DATABASE_URL in the format: mysql://user:password@host:port/database
  if (process.env.DATABASE_URL) {
    try {
      const url = new URL(process.env.DATABASE_URL);
      dbConfig.host = url.hostname;
      dbConfig.user = url.username;
      dbConfig.password = url.password;
      dbConfig.database = url.pathname.substring(1); // Remove leading slash
      dbConfig.port = url.port;
    } catch (error) {
      console.error('Error parsing DATABASE_URL:', error);
    }
  }
}

const pool = mysql.createPool(dbConfig);

export default pool;
