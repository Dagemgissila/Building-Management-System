import { prisma } from "@/config/database/db";
import { FloorDto, FloorWithSpaces, UpdateFloorDto } from "../dtos/floorSpace.dto";
import ApiError from "@/utils/apiError";
import { paginate } from "@/constants/pagination";
import { SpaceStatus } from "@/generated/prisma/enums";

export const floorService = {
    async create(data: FloorDto) {
        const exists = await prisma.floor.findUnique({
            where: { name: data.name },
        });

        let message="Floor name already exists";

        if (exists) {
            throw new ApiError(409,"Validation failed",[{field:"name",message:"Floor name already exists"}])
        }

        return prisma.floor.create({ data });
    },
    
    async findAll(query: Record<string, any> = {}) {
        const result = await paginate<any>(prisma.floor , query, {
            select: {
                id: true,
                name: true,
                level: true,
                createdAt: true,
                updatedAt: true,
                spaces: {
                  select: {
                    status: true,
                  }
                }
              },
          searchFields:["name"],
          defaultSortField:"createdAt",
        });
      
        const floorSummaries = result.data.map((floor :FloorWithSpaces)=> {
          const totalSpaces = floor.spaces.length;
          const occupied = floor.spaces.filter(s => s.status === SpaceStatus.OCCUPIED).length;
          const available = floor.spaces.filter(s => s.status === SpaceStatus.AVAILABLE).length;
      
          return {
            id: floor.id,
            name: floor.name,
            level: floor.level,
            totalSpaces,
            occupied,
            available,
            createdAt: floor.createdAt,
            updatedAt: floor.updatedAt,
          };
        });
      
        return {
          ...result,
          data: floorSummaries,
        };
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
