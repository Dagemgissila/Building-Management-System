import { SpaceStatus } from "@/generated/prisma/enums";
import { z } from "zod";

export const floorSchema = z.object({
    name: z
        .string("Floor name is required")
        .min(2, "Floor name must be at least 2 characters"),

    level: z
        .string()
        .min(1, "Level required"),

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


export type FloorWithSpaces = {
    id: number;
    name: string;
    level: string;
    createdAt: Date;
    updatedAt: Date;
    spaces: {
      id: number;
      floorId: number;
      spaceNumber: string;
      status: SpaceStatus;
      createdAt: Date;
    updatedAt: Date;

    }[];
  };
