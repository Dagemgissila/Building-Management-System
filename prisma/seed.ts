import { prisma } from "@/config/database/db";
import { seedRoles, seedAdminUser, seedPermissions } from "./seeders";


async function main() {
    console.log("🌱 Starting database seeding...");

    await seedRoles();
    await seedPermissions();
    await seedAdminUser();

    console.log("✅ Seeding completed");
}

main()
    .catch((error) => {
        console.error("❌ Seeding failed:", error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
