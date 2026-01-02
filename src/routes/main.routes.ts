import { Router } from "express";
import { AuthRoutes } from "@/modules/auth/routes/auth.routes";
const router = Router();
router.use("/auth", AuthRoutes);
export const MainRoutes = router;