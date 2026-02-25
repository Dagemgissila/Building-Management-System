import { authenticate } from "@/middlewares/auth.middleware";
import { Router } from "express";
import { invoiceControllers } from "../controllers/invoice.controllers";
const router=Router();
router.use(authenticate);
router.get("/",invoiceControllers.getInvoices);
router.get("/:id",invoiceControllers.getInvoiceById);

export const invoiceRoutes = router;