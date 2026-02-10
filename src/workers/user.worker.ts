import logger from "@/config/logger/logger";
import { env } from "@/environments/env";
import { Worker } from "bullmq";
new Worker(
    "user-queue",
    async (job) => {
        const { email } = job.data;
        logger.info(`Processing job: ${job.name}`);
    },
    {
        connection: {
            host: env.redis.host as string,
            port: 6379,
        },
        concurrency: 3,
    }
)