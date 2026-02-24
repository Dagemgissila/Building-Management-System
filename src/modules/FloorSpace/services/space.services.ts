import { prisma } from "@/config/database/db";
import ApiError from "@/utils/apiError";
import { SpaceDto, UpdateSpaceDto } from "../dtos/floorSpace.dto";
import { paginate } from "@/constants/pagination";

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

    async findAll(query:Record<string, any>={}) {
        return paginate(prisma.space,query ,{
                include: {
                    floor: true,
                },
                allowedFilters:["status","floorId"],
                searchFields:["spaceNumber"],
                defaultSortField:"createdAt",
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
        console.log("Updating space with data:", data);

        // If spaceNumber or floorId changes, recheck uniqueness
        if (data.spaceNumber) {
            const spaceNumber = data.spaceNumber ?? space.spaceNumber;

            const exists = await prisma.space.findFirst({
                where: {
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
