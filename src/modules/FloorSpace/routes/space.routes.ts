import { Router } from "express";
import { authenticate, requirePermissions } from "@/middlewares/auth.middleware";
import { validate } from "@/middlewares/validation.middleware";
import { spaceController } from "../controlles/space.controller";
import { spaceSchema, updateSpaceSchema } from "../dtos/floorSpace.dto";

const router = Router();
router.use(authenticate);

router.get("/", requirePermissions(["VIEW_SPACE"]), spaceController.getSpaces);
router.get("/:id", requirePermissions(["VIEW_SPACE"]), spaceController.getSpaceById);
router.post("/", requirePermissions(["CREATE_SPACE"]), validate(spaceSchema), spaceController.createSpace);
router.put("/:id", requirePermissions(["UPDATE_SPACE"]), validate(updateSpaceSchema), spaceController.updateSpace);
router.delete("/:id", requirePermissions(["DELETE_SPACE"]), spaceController.deleteSpace);

export const spaceRoutes = router;
