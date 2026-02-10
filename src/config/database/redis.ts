import { env } from "@/environments/env";
import Redis from "ioredis";

const redis = new Redis({
    host: env.redis.host as string,
    port: env.redis.port,
});

export default redis;
