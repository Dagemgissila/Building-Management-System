import { env } from "@/environments/env";
import { Queue } from "bullmq";
export const userQueue = new Queue("user-queue", {
    connection: {
        host: env.redis.host,
        port: env.redis.port
    }
})