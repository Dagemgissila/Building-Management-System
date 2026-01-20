import { Router } from "express";
import { authenticate, requirePermissions } from "@/middlewares/auth.middleware";
import { validate } from "@/middlewares/validation.middleware";
import {
    floorSchema,
    updateFloorSchema,
} from "../dtos/floorSpace.dto";
import { floorController } from "../controlles/floor.controller";

const router = Router();

router.use(authenticate);

router.get("/", requirePermissions(["VIEW_FLOOR"]), floorController.getFloors);
router.get("/:id", requirePermissions(["VIEW_FLOOR"]), floorController.getFloorById);
router.post("/", requirePermissions(["CREATE_FLOOR"]), validate(floorSchema), floorController.createFloor);
router.put("/:id", requirePermissions(["UPDATE_FLOOR"]), validate(updateFloorSchema), floorController.updateFloor);
router.delete("/:id", requirePermissions(["DELETE_FLOOR"]), floorController.deleteFloor);

export const floorRoutes = router;
