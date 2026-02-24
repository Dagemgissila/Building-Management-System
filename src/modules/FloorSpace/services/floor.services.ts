import { prisma } from "@/config/database/db";
import { FloorDto, UpdateFloorDto } from "../dtos/floorSpace.dto";
import ApiError from "@/utils/apiError";
import { paginate } from "@/constants/pagination";

export const floorService = {
    async create(data: FloorDto) {
        const exists = await prisma.floor.findUnique({
            where: { name: data.name },
        });

        if (exists) {
            throw new ApiError(409, "Floor name already exists");
        }

        return prisma.floor.create({ data });
    },

    async findAll(query: Record<string, any> = {}) {
        return paginate(prisma.floor,query,{
            orderBy: { level: "asc" },
        })
  
    },

    async findById(id: number) {
        const floor = await prisma.floor.findUnique({ where: { id } });

        if (!floor) {
            throw new ApiError(404, "Floor not found");
        }

        return floor;
    },

    async update(id: number, data: UpdateFloorDto) {
        const floor = await prisma.floor.findUnique({ where: { id } });

        if (!floor) {
            throw new ApiError(404, "Floor not found");
        }

        if (data.name) {
            const nameExists = await prisma.floor.findFirst({
                where: {
                    name: data.name,
                    NOT: { id },
                },
            });

            if (nameExists) {
                throw new ApiError(409, "Floor name already exists");
            }
        }

        return prisma.floor.update({
            where: { id },
            data,
        });
    },

    async remove(id: number) {
        await this.findById(id);

        return prisma.floor.delete({
            where: { id },
        });
    },
};
