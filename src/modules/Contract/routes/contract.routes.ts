import { authenticate, requirePermissions } from "@/middlewares/auth.middleware";
import { Router } from "express";
import { contractControllers } from "../controllers/contract.controllers";
import { validate } from "@/middlewares/validation.middleware";
import { createContractSchema, updateContractSchema } from "../dtos/contract.dtos";
const router=Router();
router.use(authenticate);
router.post("/",validate(createContractSchema),requirePermissions(["CREATE_CONTRACT"]) ,contractControllers.createContract);
router.get("/",requirePermissions(["VIEW_CONTRACT"]),contractControllers.getContracts);
router.get("/:id",requirePermissions(["VIEW_CONTRACT"]),contractControllers.getContractById);
router.put("/:id",validate(updateContractSchema),requirePermissions(["UPDATE_CONTRACT"]),contractControllers.updateContract);
router.delete("/:id",requirePermissions(["DELETE_CONTRACT"]),contractControllers.removeContract);

export const contractRoutes = router;
