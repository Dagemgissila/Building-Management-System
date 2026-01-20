import { z } from "zod";

export const floorSchema = z.object({
    name: z
        .string("Floor name is required")
        .min(2, "Floor name must be at least 2 characters"),

    level: z
        .number()
        .int()
        .min(-5, "Level can be basement (negative) or above ground"),

    totalSpace: z
        .number()
        .int()
        .positive("Total space must be a positive number"),
});



export const spaceSchema = z.object({
    floorId: z.number().int().positive(),
    spaceNumber: z
        .string()
        .min(1, "Space number is required")
        .max(20),

    areaSqm: z.number().positive().optional(),
    baseRent: z.number().positive().optional(),
});

export const updateSpaceSchema = spaceSchema.partial();
export const updateFloorSchema = floorSchema.partial();


export type FloorDto = z.infer<typeof floorSchema>;
export type UpdateFloorDto = z.infer<typeof updateFloorSchema>;
export type SpaceDto = z.infer<typeof spaceSchema>;
export type UpdateSpaceDto = z.infer<typeof updateSpaceSchema>;
