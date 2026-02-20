import { prisma } from "@/config/database/db";
import { SpaceStatus } from "@/generated/prisma/enums";

const {AVAILABLE}=SpaceStatus;

export const DashboardServices = {
    async getDashboardData() {
        const totalTenant=await prisma.tenant.count();
        const totalFloor=await prisma.floor.count();
        const availableSpace=await prisma.space.count({
            where:{status:AVAILABLE}
        });
        const totalSpace=await prisma.space.count();

        return {
            totalTenant,
            totalFloor,
            availableSpace,
            totalSpace
        }

    }
}