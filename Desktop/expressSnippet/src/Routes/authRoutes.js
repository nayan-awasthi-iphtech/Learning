import express from "express";
import { loginController, registerController } from "../Controller/userController.js";
import { loginLimiter } from "../Middleware/rateLimiter.js";

const router = express.Router();

router.post("/login", loginLimiter,loginController)
router.post("/register", registerController)

export default router;