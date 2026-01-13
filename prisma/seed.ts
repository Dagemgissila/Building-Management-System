import { prisma } from "@/config/database/db";
import { seedRoles, seedAdminUser, seedPermissions } from "./seeders";
import logger from "@/config/logger/logger";


async function main() {
    logger.info("🌱 Starting database seeding...");

    await seedRoles();
    await seedPermissions();
    await seedAdminUser();

    logger.info("✅ Seeding completed");
}

main()
    .catch((error) => {
        logger.error("❌ Seeding failed:", error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
