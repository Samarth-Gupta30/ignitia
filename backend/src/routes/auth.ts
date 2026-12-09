
import { Router } from "express";
import { authenticateToken } from "../middleware/auth.js";

import {
  registerController,
  loginController,
  meController,
} from "../controllers/authController.js";

const router = Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.get("/me", authenticateToken, meController);

export default router;
