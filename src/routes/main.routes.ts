import { Router } from "express";
import { AuthRoutes } from "@/modules/auth/routes/auth.routes";
import { roleRoutes } from "@/modules/RolePermission/routes/role.routes";
const router = Router();
router.use("/auth", AuthRoutes);
router.use("/roles", roleRoutes);
export const MainRoutes = router;