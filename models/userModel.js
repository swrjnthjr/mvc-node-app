const db = require("../config/db");

const User = {
  // Fetch all users (excluding passwords)
  getAll: async () => {
    const [rows] = await db.query(
      "SELECT id, name, email, created_at FROM users",
    );
    return rows;
  },

  // Fetch a single user by ID
  getById: async (id) => {
    const [rows] = await db.query(
      "SELECT id, name, email, created_at FROM users WHERE id = ?",
      [id],
    );
    return rows[0];
  },

  // Used for login (includes password hash)
  findByEmail: async (email) => {
    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    return rows[0];
  },

  // Create a new user
  create: async ({ name, email, password }) => {
    const [result] = await db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, password],
    );
    return { id: result.insertId, name, email };
  },
};

module.exports = User;
