const db = require("../config/db");

async function createUser({ email, passwordHash, full_name, gender, mobile_no, signup_type }) {
  const result = await db.query(
    `INSERT INTO users (email, password, full_name, gender, mobile_no, signup_type)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [email, passwordHash, full_name, gender, mobile_no, signup_type]
  );
  return result.rows[0];
}

async function findUserByEmail(email) {
  const res = await db.query("SELECT * FROM users WHERE email=$1", [email]);
  return res.rows[0];
}

async function findUserById(id) {
  const res = await db.query("SELECT * FROM users WHERE id=$1", [id]);
  return res.rows[0];
}

module.exports = { createUser, findUserByEmail, findUserById };
