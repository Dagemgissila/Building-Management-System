import { Router } from "express";
import { authController } from "../controllers/auth.controllers";
import { validate } from "@/middlewares/validation.middleware";
import { changePasswordSchema, forgetPasswordSchema, loginSchema, resetPasswordSchema, tokenSchema } from "../dtos/auth.dto";
import { authenticate } from "@/middlewares/auth.middleware";
import { loginRateLimiter } from "@/middlewares/login.middleware";
const router = Router();

router.post("/login", loginRateLimiter, validate(loginSchema), authController.login);
router.post("/logout", authenticate, authController.logout)
router.post("/refresh-token", validate(tokenSchema), authController.refreshToken)
router.post("/forget-password", loginRateLimiter, validate(forgetPasswordSchema), authController.forgetPassword);
router.post("/change-password", authenticate, validate(changePasswordSchema), authController.changePassword);
router.post("/reset-password", loginRateLimiter, validate(resetPasswordSchema), authController.resetPassword);


export const AuthRoutes = router;
