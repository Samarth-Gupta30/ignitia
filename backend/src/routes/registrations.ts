
import { Router } from "express";

import { authenticateToken } from "../middleware/auth.js";

import {
  createRegistrationController,
  getMyRegistrationsController,
  getRegistrationByIdController,
} from "../controllers/registrationController.js";

const router = Router();

// All registration routes require login.
router.use(authenticateToken);

router.post("/", createRegistrationController);
router.get("/my", getMyRegistrationsController);
router.get("/:id", getRegistrationByIdController);

export default router;
