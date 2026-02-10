import { prisma } from "@/config/database/db";
import { seedRoles, seedAdminUser, seedPermissions, mallSeeder } from "./seeders";
import logger from "@/config/logger/logger";
import { env } from "@/environments/env";


async function main() {
    logger.info("🌱 Starting database seeding...");
    if (env.nodeEnv === "production") {
        logger.warn("⚠️ Running PRODUCTION seed");
    }

    await seedRoles();
    await seedPermissions();
    await seedAdminUser();
    await mallSeeder();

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
