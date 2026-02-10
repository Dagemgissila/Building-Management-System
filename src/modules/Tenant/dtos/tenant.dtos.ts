import { z } from "zod";
import { TenantType, TenantStatus } from "@/generated/prisma/client";

export const createTenantSchema = z.object({
    legalName: z
        .string()
        .min(2, "Legal name must be at least 2 characters")
        .max(255),
    tradeName: z.string().max(255).optional().nullable(),
    registrationNo: z.string().max(100).optional().nullable(),
    taxId: z.string().max(100).optional().nullable(),
    phone: z
        .string()
        .min(9, "Phone number is too short")
        .max(20)
        .regex(/^[0-9+]+$/, "Invalid phone number"),
    email: z.string().email("Invalid email").optional().nullable(),
    address: z.string().max(500).optional().nullable(),
    industryId: z.number().int().positive("Industry is required"),
    tenantType: z.enum(TenantType),
    status: z.enum(TenantStatus).optional(),
});

export const updateTenantSchema = createTenantSchema.partial();
export type CreateTenantDto = z.infer<typeof createTenantSchema>;
export type UpdateTenantDto = z.infer<typeof updateTenantSchema>;
