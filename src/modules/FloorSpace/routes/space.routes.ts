import { authenticate } from "@/middlewares/auth.middleware";
import { Router } from "express";
import { SpaceController } from "../controlles/space.controller";
const router = Router();
router.get("/", authenticate, SpaceController.getSpaces);
router.get("/:id", authenticate, SpaceController.getSpace);
router.put("/:id", authenticate, SpaceController.updateSpace);
router.delete("/:id", authenticate, SpaceController.deleteSpace);
export const SpaceRoutes = router;