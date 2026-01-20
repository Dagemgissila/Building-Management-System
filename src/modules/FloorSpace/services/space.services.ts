import { prisma } from "@/config/database/db";
import ApiError from "@/utils/apiError";
import { SpaceDto, UpdateSpaceDto } from "../dtos/floorSpace.dto";

export const spaceService = {
    async create(data: SpaceDto) {
        const floor = await prisma.floor.findUnique({
            where: { id: data.floorId },
        });
        if (!floor) {
            throw new ApiError(404, "Floor not found");
        }
        // Ensure space number unique per floor
        const exists = await prisma.space.findFirst({
            where: {
                floorId: data.floorId,
                spaceNumber: data.spaceNumber,
            },
        });

        if (exists) {
            throw new ApiError(
                409,
                "Space number already exists on this floor"
            );
        }

        return prisma.space.create({ data });
    },

    async findAll() {
        return prisma.space.findMany({
            include: {
                floor: true,
            },
        });
    },

    async findById(id: number) {
        const space = await prisma.space.findUnique({
            where: { id },
            include: { floor: true },
        });

        if (!space) {
            throw new ApiError(404, "Space not found");
        }

        return space;
    },

    async update(id: number, data: UpdateSpaceDto) {
        const space = await prisma.space.findUnique({ where: { id } });

        if (!space) {
            throw new ApiError(404, "Space not found");
        }

        // If spaceNumber or floorId changes, recheck uniqueness
        if (data.spaceNumber || data.floorId) {
            const floorId = data.floorId ?? space.floorId;
            const spaceNumber = data.spaceNumber ?? space.spaceNumber;

            const exists = await prisma.space.findFirst({
                where: {
                    floorId,
                    spaceNumber,
                    NOT: { id },
                },
            });

            if (exists) {
                throw new ApiError(
                    409,
                    "Space number already exists on this floor"
                );
            }
        }

        return prisma.space.update({
            where: { id },
            data,
        });
    },

    async remove(id: number) {
        const space = await prisma.space.findUnique({ where: { id } });

        if (!space) {
            throw new ApiError(404, "Space not found");
        }

        return prisma.space.delete({
            where: { id },
        });
    },
};
