
import type {
  Response,
  NextFunction,
} from "express";

import type { AuthRequest } from "../middleware/auth.js";

import {
  createRegistrationService,
  getMyRegistrationsService,
  getRegistrationByIdService,
} from "../services/registrationService.js";

export async function createRegistrationController(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const {
      eventId,
      participantName,
      email,
      course,
      paymentStatus,
    } = req.body;

    if (
      typeof eventId !== "string" ||
      typeof participantName !== "string" ||
      typeof email !== "string" ||
      typeof course !== "string" ||
      !participantName.trim() ||
      !email.trim() ||
      !course.trim()
    ) {
      return res.status(400).json({
        message: "Valid event and participant details are required",
      });
    }

    if (!["success", "failed"].includes(paymentStatus)) {
      return res.status(400).json({
        message: "Invalid demo payment result",
      });
    }

    const result = await createRegistrationService(
      req.userId,
      {
        eventId,
        participantName,
        email,
        course,
        paymentStatus,
      }
    );

    return res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

export async function getMyRegistrationsController(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const registrations = await getMyRegistrationsService(
      req.userId
    );

    return res.json(registrations);
  } catch (error) {
    next(error);
  }
}

export async function getRegistrationByIdController(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const registration = await getRegistrationByIdService(
      String(req.params.id),
      req.userId
    );

    return res.json(registration);
  } catch (error) {
    next(error);
  }
}
