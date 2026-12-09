
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";

function generateToken(userId: string) {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  return jwt.sign({ userId }, secret, {
    expiresIn: "7d",
  });
}

export async function registerService(data: {
  name: string;
  email: string;
  course: string;
  password: string;
}) {
  const name = data.name.trim();
  const email = data.email.trim().toLowerCase();
  const course = data.course.trim();

  if (
    !name ||
    !course ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    data.password.length < 8 ||
    data.password.length > 72
  ) {
    throw Object.assign(
      new Error("Enter valid details. Password must be 8-72 characters."),
      { statusCode: 400 }
    );
  }

  const passwordHash = await bcrypt.hash(data.password, 12);

  try {
    const result = await pool.query(
      `INSERT INTO users
       (name, email, course, password_hash)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, course`,
      [name, email, course, passwordHash]
    );

    const user = result.rows[0];

    return {
      user,
      token: generateToken(user.id),
    };
  } catch (error: any) {
    if (error.code === "23505") {
      throw Object.assign(
        new Error("This email is already registered"),
        { statusCode: 409 }
      );
    }

    throw error;
  }
}

export async function loginService(
  email: string,
  password: string
) {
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
    throw Object.assign(
      new Error("Invalid email or password"),
      { statusCode: 401 }
    );
  }

  const user = {
    id: row.id,
    name: row.name,
    email: row.email,
    course: row.course,
  };

  return {
    user,
    token: generateToken(user.id),
  };
}

export async function getCurrentUserService(userId: string) {
  const result = await pool.query(
    `SELECT id, name, email, course
     FROM users
     WHERE id = $1`,
    [userId]
  );

  if (!result.rows[0]) {
    throw Object.assign(new Error("User not found"), {
      statusCode: 404,
    });
  }

  return result.rows[0];
}
