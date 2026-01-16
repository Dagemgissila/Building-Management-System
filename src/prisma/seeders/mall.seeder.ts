import { prisma } from "@/config/database/db";
import logger from "@/config/logger/logger";

export async function industrySeeder() {
    const industries = [
        { name: "Bank" },
        { name: "Company" },
        { name: "Restaurant and Coffee" },
        { name: "Retail" },
        { name: "Technology" },
        { name: "Healthcare" },
        { name: "Education" },
        { name: "Construction" },
        { name: "Real Estate" },
        { name: "Transport and Logistics" },
        { name: "Hospitality" },
        { name: "Entertainment" },
        { name: "Agriculture" },
        { name: "Telecommunications" },
        { name: "Insurance" },
        { name: "Automotive" },
        { name: "Energy and Utilities" },
        { name: "Manufacturing" },
        { name: "Media and Advertising" },
        { name: "Government" },
        { name: "Non-Profit" },
    ];

    for (const industry of industries) {
        try {
            await prisma.industry.upsert({
                where: { name: industry.name },
                update: {},
                create: { name: industry.name },
            });
            logger.info(`✅ Industry "${industry.name}" created`);
        } catch (error) {
            logger.error(`❌ Failed to create industry "${industry.name}": ${error}`);
        }
    }

    logger.info("🎉 Industry seeding complete!");

    // 2️⃣ Floors
    const floors = [
        { name: "Ground Floor", level: 0, totalSpace: 5 },
        { name: "1st Floor", level: 1, totalSpace: 5 },
        { name: "2nd Floor", level: 2, totalSpace: 5 },
    ];
    const floorRecords = [];
    for (const floor of floors) {
        const record = await prisma.floor.upsert({
            where: { name: floor.name },
            update: {},
            create: floor,
        });
        floorRecords.push(record);
        logger.info(`✅ Floor "${floor.name}" created`);
    }

    for (const floor of floorRecords) {
        for (let i = 1; i <= floor.totalSpace; i++) {
            const spaceNumber = `${floor.level}${i.toString().padStart(2, "0")}`;
            await prisma.space.upsert({
                where: { spaceNumber },
                update: {},
                create: {
                    floorId: floor.id,
                    spaceNumber,
                    areaSqm: 50 + Math.floor(Math.random() * 100), // random 50-150 sqm
                    baseRent: 5000 + Math.floor(Math.random() * 5000), // random rent
                },
            });

            logger.info(`✅ Space "${spaceNumber}" created on ${floor.name}`);
        }
    }

}

