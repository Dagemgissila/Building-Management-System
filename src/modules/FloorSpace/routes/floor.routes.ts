import { Router } from "express";
import { floorSpaceController } from "../controlles/floor.controller";
import { authenticate } from "@/middlewares/auth.middleware";
const router = Router();
router.get("/", authenticate, floorSpaceController.getFloors);
router.get("/:id/", authenticate, floorSpaceController.getFloor);
router.post("/", authenticate, floorSpaceController.createFloor);
router.delete("/:id", authenticate, floorSpaceController.deleteFloor);
router.put("/:id", authenticate, floorSpaceController.updateFloor);

export const FloorRoutes = router;