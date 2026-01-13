import { PrismaPg } from '@prisma/adapter-pg'
import { env } from '@/environments/env'
import { PrismaClient } from '@/generated/prisma/client'
import logger from '../logger/logger'
const connectionString = env.database.url

const adapter = new PrismaPg({ connectionString })
export const prisma = new PrismaClient({ adapter })


export const connectDatabase = async () => {
    try {
        await prisma.$connect();
        logger.info("✅ Database connected");
    } catch (error) {
        console.error("❌ Database connection failed");
        console.error(error);
        process.exit(1);
    }
};