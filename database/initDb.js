const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");
require("dotenv").config();

async function initDatabase() {
  let connection;
  try {
    // Connect without specifying a database first (in case it doesn't exist yet)
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      // password: process.env.DB_PASSWORD,
      multipleStatements: true, // Required to run multiple SQL statements in one file
      allowPublicKeyRetrieval: true,
    });

    const schemaPath = path.join(__dirname, "schema.sql");
    const sql = fs.readFileSync(schemaPath, "utf8");

    await connection.query(sql);
    console.log("Database and tables created successfully.");
  } catch (error) {
    console.error("Error initializing database:", error);
    process.exit(1);
  } finally {
    if (connection) await connection.end();
  }
}

initDatabase();
