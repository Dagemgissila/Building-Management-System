import logger from "@/config/logger/logger";
import { Worker } from "bullmq";
new Worker(
    "user-queue",
    async (job) => {
        const { email } = job.data;
        logger.info(`Processing job: ${job.name}`);
    },
    {
        connection: {
            host: "127.0.0.1",
            port: 6379,
        },
        concurrency: 3,
    }
)