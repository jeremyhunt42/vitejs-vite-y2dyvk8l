const mysql = require('mysql2/promise');
const { Pool } = require('pg');
require('dotenv').config();

let db;

const initializeDatabase = async () => {
  try {
    if (process.env.DB_TYPE === 'postgresql') {
      // PostgreSQL configuration
      db = new Pool({
        connectionString: process.env.DATABASE_URL || {
          host: process.env.DB_HOST,
          port: process.env.DB_PORT,
          database: process.env.DB_NAME,
          user: process.env.DB_USER,
          password: process.env.DB_PASSWORD,
        },
      });
      
      // Test connection
      const client = await db.connect();
      console.log('Connected to PostgreSQL database');
      client.release();
      
    } else {
      // MySQL configuration (default)
      db = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
      });
      
      console.log('Connected to MySQL database');
    }
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
};

const query = async (sql, params = []) => {
  try {
    if (process.env.DB_TYPE === 'postgresql') {
      const result = await db.query(sql, params);
      return result.rows;
    } else {
      const [rows] = await db.execute(sql, params);
      return rows;
    }
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
};

module.exports = {
  initializeDatabase,
  query,
  db
};