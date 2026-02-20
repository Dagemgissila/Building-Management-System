import { Router } from "express";
import { DashboradControllers } from "../controllers/dashboard.controllers";
import { authenticate, requirePermissions } from "@/middlewares/auth.middleware";

const router = Router();
router.use(authenticate);
router.get("/dashboard",requirePermissions(["VIEW_DASHBOARD"]), DashboradControllers.dashboard);

export const dashboardRoutes = router;
