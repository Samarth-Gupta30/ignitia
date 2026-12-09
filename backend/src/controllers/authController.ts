
import type { Request, Response, NextFunction } from "express";
import {
  registerService,
  loginService,
  getCurrentUserService,
} from "../services/authService.js";
import type { AuthRequest } from "../middleware/auth.js";

export async function registerController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { name, email, course, password } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof course !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        error: "All fields are required",
      });
    }

    const result = await registerService({
      name,
      email,
      course,
      password,
    });

    return res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

export async function loginController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        error: "Email and password are required",
      });
    }

    const result = await loginService(email, password);

    return res.json(result);
  } catch (error) {
    next(error);
  }
}

export async function meController(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.userId) {
      return res.status(401).json({
        error: "Authentication required",
      });
    }

    const user = await getCurrentUserService(req.userId);

    return res.json({ user });
  } catch (error) {
    next(error);
  }
}
