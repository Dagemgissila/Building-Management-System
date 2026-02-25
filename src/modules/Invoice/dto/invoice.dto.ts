import { InvoiceStatus, InvoiceType } from "@/generated/prisma/enums";
import { z } from "zod";

export const createInvoiceSchema = z
  .object({
    tenantId: z
      .number()
      .int()
      .positive()
      .describe("Tenant ID is required and must be a positive integer"),

    spaceId: z
      .number()
      .int()
      .positive()
      .describe("Space ID is required and must be a positive integer"),

    issueDate: z.preprocess(
      (arg) => (typeof arg === "string" || arg instanceof Date ? new Date(arg) : undefined),
      z.date().refine((date) => !isNaN(date.getTime()), {
        message: "Issue date is required and must be a valid date",
      })
    ),

    dueDate: z.date().describe("Due date is required and must be a valid date"),

    periodStart: z.date().describe("Period start date is required and must be valid"),

    periodEnd: z.date().describe("Period end date is required and must be valid"),

    subtotal: z
      .number()
      .positive()
      .describe("Subtotal is required and must be positive"),

    lateFee: z
      .number()
      .nonnegative()
      .optional()
      .describe("Late fee cannot be negative"),

    discount: z
      .number()
      .nonnegative()
      .optional()
      .describe("Discount cannot be negative"),


    type: z.enum(InvoiceType).describe("Type is required and must be a valid invoice type"),
  })
  .refine((data) => data.periodEnd > data.periodStart, {
    message: "Period end must be after period start",
    path: ["periodEnd"],
  })
  .refine((data) => data.dueDate >= data.issueDate, {
    message: "Due date cannot be before issue date",
    path: ["dueDate"],
  });

  export const updateInvoiceSchema = createInvoiceSchema.partial();
  export type CreateInvoiceDto = z.infer<typeof createInvoiceSchema>;
  export type UpdateInvoiceDto = z.infer<typeof updateInvoiceSchema>;