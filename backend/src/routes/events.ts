
import { Router } from "express";

import {
  getAllEventsController,
  getEventByIdController,
} from "../controllers/eventsController.js";

const router = Router();

router.get("/", getAllEventsController);
router.get("/:id", getEventByIdController);

export default router;
