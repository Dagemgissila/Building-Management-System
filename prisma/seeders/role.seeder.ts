import { prisma } from "@/config/database/db";
import logger from "@/config/logger/logger";


export async function seedRoles() {
    logger.info("🌱 Seeding roles...");

    const roles = [
        { name: "SUPER_ADMIN", description: "Super system administrator" },
        { name: "ADMIN", description: "System administrator" },
        { name: "USER", description: "Normal user" },
    ];

    for (const role of roles) {
        await prisma.role.upsert({
            where: { name: role.name },
            update: {},
            create: role,
        });

        logger.info(`✅ Role "${role.name}" ensured`);
    }
}
