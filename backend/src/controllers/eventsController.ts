
import type {
  Request,
  Response,
  NextFunction,
} from "express";

import {
  getAllEventsService,
  getEventByIdService,
} from "../services/eventService.js";

export async function getAllEventsController(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const events = await getAllEventsService();

    return res.json(events);
  } catch (error) {
    next(error);
  }
}

export async function getEventByIdController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const eventId = Array.isArray(req.params.id)
      ? req.params.id[0] ?? ""
      : req.params.id;
    const event = await getEventByIdService(eventId);

    return res.json(event);
  } catch (error) {
    next(error);
  }
}
