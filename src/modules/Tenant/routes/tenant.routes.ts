import { authenticate, requirePermissions } from "@/middlewares/auth.middleware";
import { validate } from "@/middlewares/validation.middleware";
import { Router } from "express";
import { createTenantSchema, updateTenantSchema } from "../dtos/tenant.dtos";
import { tenantControllers } from "../controllers/tenant.controllers";
const router = Router();
router.use(authenticate)
router.get("/", tenantControllers.getTenants);
router.get("/:id", tenantControllers.getTenantById);
router.post("/", validate(createTenantSchema), tenantControllers.createTenant);
router.put("/:id", validate(updateTenantSchema), tenantControllers.updateTenant);
router.delete("/:id", tenantControllers.deleteTenant,);
export const tenantRoutes = router;