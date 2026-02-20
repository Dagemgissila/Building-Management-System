import { prisma } from "@/config/database/db";
import logger from "@/config/logger/logger";

export async function seedPermissions() {
    const permissions = [
        { name: "VIEW_DASHBOARD" },
        { name: "MANAGE_ROLES" },
        { name: "VIEW_ROLES" },
        { name: "CREATE_FLOOR" },
        { name: "VIEW_FLOOR" },
        { name: "DELETE_FLOOR" },
        { name: "UPDATE_FLOOR" },
        { name: "CREATE_SPACE" },
        { name: "VIEW_SPACE" },
        { name: "DELETE_SPACE" },
        { name: "UPDATE_SPACE" },
        { name: "CREATE_TENANT" },
        { name: "VIEW_TENANT" },
        { name: "DELETE_TENANT" },
        { name: "UPDATE_TENANT" },
        { name: "VIEW_DASHBOARD" },
        { name: "CREATE_CONTRACT" },
        { name: "VIEW_CONTRACT" },
        { name: "DELETE_CONTRACT" },
        { name: "UPDATE_CONTRACT" },
        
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