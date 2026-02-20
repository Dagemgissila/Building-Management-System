import { Router } from "express";
import { RoleController } from "../controllers/role.controller";
import { validate } from "@/middlewares/validation.middleware";
import { createRoleSchema, updateRoleSchema } from "../dtos/index.dtos";
import { authenticate, requirePermissions } from "@/middlewares/auth.middleware";


const router = Router();
router.use(authenticate);

router.get("/", requirePermissions(['VIEW_ROLES']), RoleController.getRoles);
router.post("/", requirePermissions(['MANAGE_ROLES']),validate(createRoleSchema),  RoleController.createRole);
router.get("/:id", requirePermissions(['VIEW_ROLES']), RoleController.getRoleById)
router.put("/:id", requirePermissions(['MANAGE_ROLES']), validate(updateRoleSchema), RoleController.updateRole)
router.delete("/:id", requirePermissions(['MANAGE_ROLES']), RoleController.deleteRole)

export const roleRoutes = router;