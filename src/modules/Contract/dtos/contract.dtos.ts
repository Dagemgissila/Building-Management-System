import { z } from "zod";
import {
  ContractStatus,
  RentFrequency,
  EscalationType,
} from "@/generated/prisma/enums";

export const createContractSchema = z.object({
  tenantId: z
    .number( "Tenant ID is required" )
    .int()
    .positive("Tenant ID must be positive"),

  spaceId: z
    .number( "Space ID is required" )
    .int()
    .positive("Space ID must be positive"),

  startDate: z.coerce.date( "Start date is required"),

  endDate: z.coerce.date().optional(),

  rentAmount: z
    .number( "Rent amount is required")
    .positive("Rent must be positive"),

  securityDeposit: z
    .number( "Security deposit is required")
    .positive("Security deposit must be positive"),

  rentFrequency: z.nativeEnum(RentFrequency, "Rent frequency is required"),

  status: z.nativeEnum(ContractStatus).optional(),

  escalationType: z
    .nativeEnum(EscalationType)
    .optional(),

  escalationRate: z
    .number()
    .positive("Escalation rate must be positive")
    .optional(),

  escalationFrequency: z
    .nativeEnum(RentFrequency)
    .optional(),
});

export const updateContractSchema = createContractSchema.partial();

export type CreateContractDto = z.infer<typeof createContractSchema>;
export type UpdateContractDto = z.infer<typeof updateContractSchema>;