
import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";
import { authenticateToken, type AuthRequest } from "../middleware/auth.js";

const router = Router();

function generateToken(userId: string) {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  return jwt.sign(
    { userId },
    secret,
    { expiresIn: "7d" }
  );
}

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, course, password } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof course !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        error: "All fields are required"
      });
    }

    if (
      !name.trim() ||
      !course.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      password.length < 8 ||
      password.length > 72
    ) {
      return res.status(400).json({
        error: "Enter valid details. Password must be 8-72 characters."
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existing = await pool.query(
      "SELECT id FROM users WHERE email = $1",
      [normalizedEmail]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({
        error: "This email is already registered"
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const result = await pool.query(
      `INSERT INTO users
       (name, email, course, password_hash)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, course`,
      [
        name.trim(),
        normalizedEmail,
        course.trim(),
        passwordHash
      ]
    );

    const user = result.rows[0];

    return res.status(201).json({
      user,
      token: generateToken(user.id)
    });

  } catch (error: any) {
    if (error.code === "23505") {
      return res.status(409).json({
        error: "This email is already registered"
      });
    }

    console.error("Registration error:", error);

    return res.status(500).json({
      error: "Unable to create account"
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        error: "Email and password are required"
      });
    }

    const result = await pool.query(
      `SELECT id, name, email, course, password_hash
       FROM users
       WHERE email = $1`,
      [email.trim().toLowerCase()]
    );

    const row = result.rows[0];

    if (
      !row ||
      !(await bcrypt.compare(password, row.password_hash))
    ) {
      return res.status(401).json({
        error: "Invalid email or password"
      });
    }

    const user = {
      id: row.id,
      name: row.name,
      email: row.email,
      course: row.course
    };

    return res.json({
      user,
      token: generateToken(user.id)
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      error: "Unable to login"
    });
  }
});

// CURRENT USER
router.get("/me", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, email, course
       FROM users
       WHERE id = $1`,
      [req.userId]
    );

    if (!result.rows[0]) {
      return res.status(404).json({
        error: "User not found"
      });
    }

    return res.json({
      user: result.rows[0]
    });

  } catch (error) {
    console.error("Profile error:", error);

    return res.status(500).json({
      error: "Unable to retrieve user"
    });
  }
});

export default router;
