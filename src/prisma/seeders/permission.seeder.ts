import { prisma } from "@/config/database/db";
import logger from "@/config/logger/logger";

export async function seedPermissions() {
    const permissions = [
        { name: "VIEW_DASHBOARD" },
        { name: "MANAGE_ROLES" },
        { name: "VIEW_ROLES" },
    ];

    for (const permission of permissions) {
        await prisma.permission.upsert({
            where: { name: permission.name },
            update: {},
            create: permission
        })
        logger.info(`✅ Permission "${permission.name}" ensured`);
    }

}