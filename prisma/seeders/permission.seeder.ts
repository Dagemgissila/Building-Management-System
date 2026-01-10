import { prisma } from "@/config/database/db";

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
        console.log(`✅ Permission "${permission.name}" ensured`);
    }

}