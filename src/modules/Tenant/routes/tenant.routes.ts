import { authenticate, requirePermissions } from "@/middlewares/auth.middleware";
import { validate } from "@/middlewares/validation.middleware";
import { Router } from "express";
import { createTenantSchema, updateTenantSchema } from "../dtos/tenant.dtos";
import { tenantControllers } from "../controllers/tenant.controllers";
const router = Router();
router.use(authenticate);

router.get("/",requirePermissions(["VIEW_TENANT"]), tenantControllers.getTenants);
router.get("/:id",requirePermissions(["VIEW_TENANT"]), tenantControllers.getTenantById);
router.post("/",requirePermissions(["CREATE_TENANT"]), validate(createTenantSchema), tenantControllers.createTenant);
router.put("/:id",requirePermissions(["UPDATE_TENANT"]), validate(updateTenantSchema), tenantControllers.updateTenant);
router.delete("/:id",requirePermissions(["DELETE_TENANT"]), tenantControllers.deleteTenant);
export const tenantRoutes = router;