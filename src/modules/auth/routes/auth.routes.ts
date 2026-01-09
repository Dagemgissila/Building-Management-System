import { Router } from "express";
import { authController } from "../controllers/auth.controllers";
import { validate } from "@/middlewares/validation.middleware";
import { loginSchema, tokenSchema } from "../dtos/auth.dto";
import { authenticate } from "@/middlewares/auth.middleware";
const router = Router();

router.post("/login", validate(loginSchema), authController.login);
router.post("/logout", authenticate, authController.logout)
router.post("/refresh-token", validate(tokenSchema), authController.refreshToken)

export const AuthRoutes = router;
