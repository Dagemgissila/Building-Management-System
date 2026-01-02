import { Router } from "express";
import { authController } from "../controllers/auth.controllers";
import { validate } from "@/middlewares/validation.middleware";
import { loginSchema } from "../dtos/auth.dto";
const router = Router();

router.post("/login", validate(loginSchema), authController.login);

export const AuthRoutes = router;
